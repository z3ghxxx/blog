import { createCipheriv, pbkdf2Sync, randomBytes } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, extname, isAbsolute, join, relative, resolve } from "node:path";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";
import { parseMarkdownSource } from "../src/content/frontmatter.ts";
import { countWords } from "../src/content/markdown.ts";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PRIVATE_ROOT = join(ROOT, "private");
const POSTS_ROOT = join(ROOT, "src", "content", "posts");
const PAYLOAD_ROOT = join(ROOT, "public", "fonscape", "protected");
const KDF_ITERATIONS = 600_000;
const PAYLOAD_AAD = "fonscape-protected-post-v1";
const DEFAULT_EXCERPT = "这是一篇受密码保护的文章，输入密码后查看。";
const MIME_BY_EXTENSION: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
};

function isInside(parent: string, target: string): boolean {
  const rel = relative(parent, target);
  return rel !== "" && !rel.startsWith("..") && !isAbsolute(rel);
}

function usage(): string {
  return [
    "用法：pnpm protect:post private/posts/<article>.md",
    "密码：设置环境变量 FONSCAPE_POST_PASSWORD（推荐），或交互式输入。",
    "说明：明文只放在 private/ 目录（已被 .gitignore 忽略），脚本会生成锁定用的 stub 和加密载荷。",
  ].join("\n");
}

async function resolvePassword(): Promise<string> {
  const fromEnv = process.env.FONSCAPE_POST_PASSWORD;
  if (fromEnv) return fromEnv;
  if (!process.stdin.isTTY) throw new Error("请通过环境变量 FONSCAPE_POST_PASSWORD 提供文章密码。");
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    return (await rl.question("文章密码（至少 8 位，输入可见）：")).trim();
  } finally {
    rl.close();
  }
}

function fenceLines(lines: readonly string[]): boolean[] {
  const flags: boolean[] = [];
  let fence = false;
  for (const line of lines) {
    if (/^\s*(?:```|~~~)/u.test(line)) {
      flags.push(true);
      fence = !fence;
      continue;
    }
    flags.push(fence);
  }
  return flags;
}

async function inlinePrivateImages(markdown: string, sourceDir: string): Promise<{ markdown: string; embedded: number; publicImages: number }> {
  const lines = markdown.split(/\r?\n/u);
  const fenced = fenceLines(lines);
  const pattern = /!\[([^\]]*)\]\(([^)\s]+)(\s+"[^"]*")?\)/gu;
  const targets = new Map<string, string>();
  let publicImages = 0;

  for (let index = 0; index < lines.length; index += 1) {
    if (fenced[index]) continue;
    for (const match of lines[index].matchAll(pattern)) {
      const url = match[2];
      if (/^(?:https?:)?\/\//iu.test(url) || url.startsWith("data:") || url.startsWith("/")) {
        publicImages += 1;
        continue;
      }
      if (!targets.has(url)) {
        const decoded = decodeURIComponent(url.split("#")[0].split("?")[0]);
        const imagePath = resolve(sourceDir, decoded);
        if (!existsSync(imagePath)) throw new Error(`图片不存在：${url}（解析为 ${imagePath}）`);
        targets.set(url, imagePath);
      }
    }
  }

  const dataUrls = new Map<string, string>();
  for (const [url, imagePath] of targets) {
    const mime = MIME_BY_EXTENSION[extname(imagePath).toLowerCase()];
    if (!mime) throw new Error(`不支持的图片格式：${url}`);
    const data = await readFile(imagePath);
    dataUrls.set(url, `data:${mime};base64,${data.toString("base64")}`);
  }

  const transformed = lines.map((line, index) => {
    if (fenced[index]) return line;
    return line.replace(pattern, (match: string, alt: string, url: string, title: string | undefined) => {
      const dataUrl = dataUrls.get(url);
      return dataUrl ? `![${alt}](${dataUrl}${title ?? ""})` : match;
    });
  });

  return { markdown: transformed.join("\n"), embedded: dataUrls.size, publicImages };
}

async function main(): Promise<void> {
  const sourceArg = process.argv.slice(2).find((arg) => !arg.startsWith("--"));
  if (!sourceArg) {
    console.error(usage());
    process.exitCode = 1;
    return;
  }
  const sourcePath = resolve(process.cwd(), sourceArg);
  const insideRepo = isInside(ROOT, sourcePath);
  if (insideRepo && !isInside(PRIVATE_ROOT, sourcePath)) {
    throw new Error("明文源文件必须放在 private/ 目录（已被 .gitignore 忽略），不能放在仓库其他位置。");
  }
  const raw = (await readFile(sourcePath, "utf8")).replace(/^\uFEFF/u, "");
  const { data, filename, content } = parseMarkdownSource(sourcePath, raw);
  const slug = typeof data.slug === "string" && data.slug ? data.slug : filename;
  if (!/^[a-z0-9][a-z0-9_-]*$/u.test(slug) || ["site-about", "site-friends"].includes(slug)) {
    throw new Error(`slug 格式无效或使用了保留地址：${slug}`);
  }
  for (const field of ["title", "category", "date"] as const) {
    if (typeof data[field] !== "string" || !(data[field] as string).trim()) throw new Error(`Frontmatter 缺少 ${field}。`);
  }
  if (data.passwordHint !== undefined && typeof data.passwordHint !== "string") throw new Error("Frontmatter passwordHint 必须是字符串。");
  if (!content.trim()) throw new Error("文章正文为空。");
  const password = await resolvePassword();
  if (password.length < 8) throw new Error("密码至少需要 8 个字符。");

  const header = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)/u);
  if (!header) throw new Error("缺少 Frontmatter。");
  const carriedLines = header[1].split(/\r?\n/u).filter((line) => line.trim() && !/^\s*(?:locked|wordCount|excerpt)\s*:/u.test(line));
  const excerpt = typeof data.excerpt === "string" && data.excerpt.trim() ? data.excerpt.trim() : DEFAULT_EXCERPT;
  carriedLines.push(`excerpt: ${JSON.stringify(excerpt)}`);
  carriedLines.push("locked: true");
  carriedLines.push(`wordCount: ${countWords(content)}`);

  const stubPath = join(POSTS_ROOT, `${slug}.md`);
  if (existsSync(stubPath)) {
    const existing = await readFile(stubPath, "utf8");
    if (parseMarkdownSource(stubPath, existing).data.locked !== true) {
      throw new Error(`${slug} 已存在于 src/content/posts 且不是加密文章，请换一个 slug。`);
    }
  }
  const stub = `---\n${carriedLines.join("\n")}\n---\n`;

  const transformed = await inlinePrivateImages(content, dirname(sourcePath));
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const key = pbkdf2Sync(password, salt, KDF_ITERATIONS, 32, "sha256");
  const cipher = createCipheriv("aes-256-gcm", key, iv, { authTagLength: 16 });
  cipher.setAAD(Buffer.from(PAYLOAD_AAD, "utf8"));
  const ciphertext = Buffer.concat([cipher.update(transformed.markdown, "utf8"), cipher.final(), cipher.getAuthTag()]);
  const payload = {
    version: 1,
    alg: "AES-256-GCM",
    kdf: "PBKDF2-SHA256",
    iterations: KDF_ITERATIONS,
    salt: salt.toString("base64"),
    iv: iv.toString("base64"),
    ciphertext: ciphertext.toString("base64"),
  };
  const payloadPath = join(PAYLOAD_ROOT, `${slug}.json`);

  await mkdir(PAYLOAD_ROOT, { recursive: true });
  await mkdir(POSTS_ROOT, { recursive: true });
  await writeFile(stubPath, stub, "utf8");
  await writeFile(payloadPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");

  console.log(`已生成锁定文章：${relative(ROOT, stubPath)}`);
  console.log(`已生成加密载荷：${relative(ROOT, payloadPath)}（${Buffer.byteLength(JSON.stringify(payload))} 字节）`);
  console.log(`正文 ${countWords(content)} 字；已加密内嵌图片 ${transformed.embedded} 张。`);
  if (transformed.publicImages > 0) console.log(`注意：文中有 ${transformed.publicImages} 张图片使用公开路径（/assets 或外链），这些图片不会被加密。`);
  console.log("请记得把 stub 和加密载荷一起提交；private/ 目录不会也不应提交。");
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
