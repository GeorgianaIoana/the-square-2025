// Build-time prerender: writes static HTML for every public route into dist/.
// Runs after `vite build` (client) and `vite build --ssr src/entry-server.tsx` (server bundle).
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(process.cwd());
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const template = readFileSync(join(dist, "index.html"), "utf8");
const SEO_BLOCK = /<!--seo-start-->[\s\S]*?<!--seo-end-->/;
const ROOT_DIV = '<div id="root"></div>';
const HERO_PRELOAD = /<link rel="preload" as="image"[^>]*echipa-the-square\.webp[^>]*>\s*/;
if (!HERO_PRELOAD.test(template)) {
  throw new Error("dist/index.html: home hero preload not found (update HERO_PRELOAD in prerender.mjs)");
}
if (!SEO_BLOCK.test(template) || !template.includes(ROOT_DIV)) {
  throw new Error("dist/index.html is missing the <!--seo-start-->…<!--seo-end--> block or the empty #root div");
}

const { render, PRERENDER_ROUTES } = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);

const pages = [...PRERENDER_ROUTES.map((route) => ({ route, file: route === "/" ? "index.html" : `${route.slice(1)}/index.html` })),
  { route: "/404", file: "404.html" }];

for (const { route, file } of pages) {
  const { html, head, lang } = await render(route);
  if (route !== "/404" && html.length < 500) {
    throw new Error(`Prerender of ${route} produced almost no HTML (${html.length} chars)`);
  }
  // The home hero image is preloaded in index.html; on other pages that preload only
  // competes with their own LCP image, so drop it there.
  const isHome = route === "/" || route === "/en";
  const out = (isHome ? template : template.replace(HERO_PRELOAD, ""))
    .replace(SEO_BLOCK, `<!--seo-start-->\n    ${head}\n    <!--seo-end-->`)
    .replace(ROOT_DIV, `<div id="root">${html}</div>`)
    .replace('<html lang="ro">', `<html lang="${lang}">`);
  const target = join(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, out, "utf8");
  console.log(`prerendered ${route.padEnd(24)} -> dist/${file} (${(out.length / 1024).toFixed(0)} KB)`);
}

// sitemap.xml from the same route list (noindex pages excluded)
const SITE = "https://www.thesquarechessclub.com";
const today = new Date().toISOString().slice(0, 10);
const urls = PRERENDER_ROUTES.filter((r) => r !== "/thank-you").map((route) => {
  const loc = route === "/" ? `${SITE}/` : `${SITE}${route}`;
  // Home and blog pages exist in both languages: list each pair as hreflang alternates.
  const roPath = route.startsWith("/en") ? route.slice(3) || "/" : route;
  const bilingual = roPath === "/" || roPath.startsWith("/blog") || roPath === "/programare" || roPath === "/sponsorizare";
  const roUrl = roPath === "/" ? `${SITE}/` : `${SITE}${roPath}`;
  const enUrl = `${SITE}/en${roPath === "/" ? "" : roPath}`;
  const alternates = bilingual
    ? `\n    <xhtml:link rel="alternate" hreflang="ro" href="${roUrl}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>`
    : "";
  const priority = roPath === "/" ? "1.0" : roPath.startsWith("/blog") ? "0.8" : "0.3";
  return `  <url>\n    <loc>${loc}</loc>${alternates}\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
});
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
  "utf8",
);
console.log(`sitemap.xml: ${urls.length} URLs`);

rmSync(ssrDir, { recursive: true, force: true });
