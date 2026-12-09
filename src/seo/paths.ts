/**
 * Pages that exist at both /… (Romanian) and /en/… (English).
 * Keep in sync with the inline check in scripts/prerender.mjs (plain Node, can't import this).
 */
export function isBilingualPath(path: string): boolean {
  return (
    path === "/" ||
    path === "/blog" ||
    path.startsWith("/blog/") ||
    path === "/programare" ||
    path === "/sponsorizare"
  );
}

/** Internal links use this so crawlers on an English page keep finding English pages. */
export function localizePath(path: string, language: "ro" | "en"): string {
  if (language !== "en" || !isBilingualPath(path)) return path;
  return path === "/" ? "/en" : `/en${path}`;
}
