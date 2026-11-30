import { SITE } from "./site";

/**
 * Prefix a root-relative static asset path with the deployment basePath.
 * GitHub Pages project repos serve from /<repo-name>/, so raw "/products/x.svg"
 * would 404. User-site repos have an empty basePath and this is a no-op.
 * Derives the prefix from SITE.url path so config stays in one place.
 */
const PREFIX = (() => {
  try {
    const p = new URL(SITE.url).pathname.replace(/\/$/, "");
    return p === "" ? "" : p;
  } catch {
    return "";
  }
})();

export function asset(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${PREFIX}${path}`;
}

export default asset;
