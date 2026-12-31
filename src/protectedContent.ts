import { withBasePath } from "./basePath.ts";

const PAYLOAD_VERSION = 1;
const PAYLOAD_ALGORITHM = "AES-256-GCM";
const PAYLOAD_KDF = "PBKDF2-SHA256";
const PAYLOAD_AAD = "fonscape-protected-post-v1";
const MAX_KDF_ITERATIONS = 5_000_000;

interface ProtectedPayload {
  version: number;
  alg: string;
  kdf: string;
  iterations: number;
  salt: string;
  iv: string;
  ciphertext: string;
}

export type ProtectedContentErrorKind = "http" | "network" | "invalid" | "unsupported" | "password";

export class ProtectedContentError extends Error {
  readonly kind: ProtectedContentErrorKind;

  constructor(kind: ProtectedContentErrorKind, message: string) {
    super(message);
    this.name = "ProtectedContentError";
    this.kind = kind;
  }
}

function isProtectedPayload(value: unknown): value is ProtectedPayload {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  return typeof record.version === "number"
    && typeof record.alg === "string"
    && typeof record.kdf === "string"
    && typeof record.iterations === "number"
    && Number.isInteger(record.iterations)
    && typeof record.salt === "string"
    && typeof record.iv === "string"
    && typeof record.ciphertext === "string";
}

function decodeBase64(value: string): Uint8Array<ArrayBuffer> {
  let binary: string;
  try {
    binary = atob(value);
  } catch {
    throw new ProtectedContentError("invalid", "加密数据格式无效。");
  }
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

export async function decryptProtectedPost(slug: string, password: string): Promise<string> {
  let response: Response;
  try {
    response = await fetch(withBasePath(`/fonscape/protected/${encodeURIComponent(slug)}.json`), {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
  } catch {
    throw new ProtectedContentError("network", "加密内容加载失败，请检查网络后重试。");
  }
  if (!response.ok) {
    throw new ProtectedContentError("http", response.status === 404 ? "没有找到这篇文章的加密内容。" : `加密内容加载失败（${response.status}）。`);
  }
  let value: unknown;
  try {
    value = await response.json();
  } catch {
    throw new ProtectedContentError("invalid", "加密内容格式无效。");
  }
  if (!isProtectedPayload(value)
    || value.version !== PAYLOAD_VERSION
    || value.alg !== PAYLOAD_ALGORITHM
    || value.kdf !== PAYLOAD_KDF
    || value.iterations < 1_000
    || value.iterations > MAX_KDF_ITERATIONS) {
    throw new ProtectedContentError("invalid", "加密内容格式无效。");
  }
  if (typeof crypto === "undefined" || !crypto.subtle) {
    throw new ProtectedContentError("unsupported", "当前浏览器环境不支持解密，请通过 HTTPS 访问网站。");
  }
  const encoder = new TextEncoder();
  try {
    const keyMaterial = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey(
      { name: "PBKDF2", hash: "SHA-256", salt: decodeBase64(value.salt), iterations: value.iterations },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"],
    );
    const plaintext = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: decodeBase64(value.iv), additionalData: encoder.encode(PAYLOAD_AAD) },
      key,
      decodeBase64(value.ciphertext),
    );
    return new TextDecoder().decode(plaintext);
  } catch (error) {
    if (error instanceof ProtectedContentError) throw error;
    throw new ProtectedContentError("password", "密码不正确，请重新输入。");
  }
}
