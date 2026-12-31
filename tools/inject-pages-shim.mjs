import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// 仅供 GitHub Pages 工作流在 `pnpm build` 之后调用。
// 作用：注入纯静态 API 垫片，并生成 404.html 作为路径式 SPA 的回退页面。
const rawBase = process.env.BASE_PATH || "/";
const base = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;
const distDir = resolve(process.cwd(), "dist");
const indexPath = resolve(distDir, "index.html");
const shimPath = resolve(distDir, "static-api-shim.js");

if (!existsSync(indexPath)) {
  console.error("[pages] dist/index.html not found. Run `pnpm build` first.");
  process.exit(1);
}
if (!existsSync(shimPath)) {
  console.error("[pages] dist/static-api-shim.js not found. Check public/static-api-shim.js.");
  process.exit(1);
}

let html = readFileSync(indexPath, "utf8");
const tag = `<script src="${base}static-api-shim.js"></script>`;

if (!html.includes(tag)) {
  html = html.replace("</head>", `    ${tag}\n  </head>`);
}

writeFileSync(indexPath, html, "utf8");
writeFileSync(resolve(distDir, "404.html"), html, "utf8");
console.log(`[pages] injected ${base}static-api-shim.js and wrote 404.html SPA fallback`);
