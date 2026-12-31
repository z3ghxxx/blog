/// <reference types="vite/client" />
/**
 * Helpers for hosting the SPA under a sub-path, such as the /blog/ GitHub
 * Pages project site. BASE_PATH is set at build time; Vite exposes the same
 * value to client code through import.meta.env.BASE_URL.
 */
function readConfiguredBase(): string | undefined {
  if (typeof process !== "undefined" && process.env && process.env.BASE_PATH) {
    return process.env.BASE_PATH;
  }
  try {
    return import.meta.env?.BASE_URL;
  } catch {
    return undefined;
  }
}

function normalizeBasePath(value: string | undefined): string {
  const raw = String(value || "/").trim();
  if (!raw || raw === "/") return "/";
  const withLeading = raw.startsWith("/") ? raw : `/${raw}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

export const SITE_BASE_PATH = normalizeBasePath(readConfiguredBase());

export function withBasePath(path: unknown): string {
  const value = String(path ?? "");
  if (!value.startsWith("/") || value.startsWith("//")) return value;
  if (SITE_BASE_PATH === "/") return value;
  const baseWithoutTrailingSlash = SITE_BASE_PATH.slice(0, -1);
  if (value === baseWithoutTrailingSlash || value.startsWith(SITE_BASE_PATH)) return value;
  return `${SITE_BASE_PATH}${value.slice(1)}`;
}

export function stripBasePath(pathname: unknown): string {
  const value = String(pathname || "/");
  if (SITE_BASE_PATH === "/") return value || "/";
  const baseWithoutTrailingSlash = SITE_BASE_PATH.slice(0, -1);
  if (value === baseWithoutTrailingSlash) return "/";
  if (value.startsWith(SITE_BASE_PATH)) return `/${value.slice(SITE_BASE_PATH.length)}`;
  return value || "/";
}
