/**
 * Normalize the optional public site root used by generated absolute links.
 * A sub-path is allowed for GitHub Pages project sites, for example
 * https://username.github.io/blog. An empty value disables those links.
 */
export function normalizeSiteUrl(value: unknown): string {
  if (value === undefined || value === null || (typeof value === "string" && !value.trim())) return "";
  if (typeof value !== "string") throw new Error("fonscape.config.js 的 siteUrl 必须是 http(s) URL 或空字符串。");
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    throw new Error("fonscape.config.js 的 siteUrl 必须是有效的 http(s) URL。");
  }
  if (!/^https?:$/iu.test(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error("fonscape.config.js 的 siteUrl 必须是没有账号、查询参数或片段的 http(s) URL。");
  }
  const pathname = url.pathname.replace(/\/+$/u, "");
  return `${url.origin}${pathname}`;
}

/** Resolve a canonical application or feed path at the configured public site root. */
export function siteUrlForPath(siteUrl: unknown, path: unknown): string {
  const base = normalizeSiteUrl(siteUrl);
  if (!base) return "";
  const value = String(path || "/").replace(/^\/+/u, "");
  return new URL(value, `${base}/`).toString();
}
