/**
 * Home and blog exist at both /… (Romanian) and /en/… (English).
 * Internal links use this so crawlers on an English page keep finding English pages.
 */
export function localizePath(path: string, language: "ro" | "en"): string {
  const bilingual = path === "/" || path === "/blog" || path.startsWith("/blog/") || path === "/programare";
  if (language !== "en" || !bilingual) return path;
  return path === "/" ? "/en" : `/en${path}`;
}
