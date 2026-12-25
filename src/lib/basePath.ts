// Single source of truth for the GitHub Pages subpath this site is served
// from. next.config.ts imports this for its `basePath` option; anywhere else
// that needs to link to a file under /public/ with a plain <a href> (not
// next/link or next/image, which rewrite basePath automatically) must prefix
// with this constant too, or the link silently resolves to the wrong URL in
// production (it still "works" in local dev at the root, which is exactly
// why this kind of bug slips through — it only breaks once deployed).
export const BASE_PATH = "/krishanu-portfolio";

export function withBasePath(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
