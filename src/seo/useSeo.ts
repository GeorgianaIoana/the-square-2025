import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSeo, type SeoData } from "./routes";

const setMeta = (selector: string, attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

/**
 * Keeps <head> in sync during client-side navigation. The initial values are already
 * in the prerendered HTML (scripts/prerender.mjs), so crawlers don't depend on this.
 */
export function applySeo(seo: SeoData) {
  document.title = seo.title;
  setMeta('meta[name="description"]', "name", "description", seo.description);
  setMeta('meta[name="robots"]', "name", "robots", seo.robots);
  setMeta('meta[property="og:type"]', "property", "og:type", seo.ogType);
  setMeta('meta[property="og:url"]', "property", "og:url", seo.canonical);
  setMeta('meta[property="og:title"]', "property", "og:title", seo.title);
  setMeta('meta[property="og:description"]', "property", "og:description", seo.description);
  setMeta('meta[property="og:image"]', "property", "og:image", seo.image);
  setMeta('meta[property="og:image:alt"]', "property", "og:image:alt", seo.imageAlt ?? seo.title);
  setMeta('meta[name="twitter:title"]', "name", "twitter:title", seo.title);
  setMeta('meta[name="twitter:description"]', "name", "twitter:description", seo.description);
  setMeta('meta[name="twitter:image"]', "name", "twitter:image", seo.image);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (seo.robots.startsWith("noindex")) {
    canonical?.remove();
  } else {
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = seo.canonical;
  }

  document.head.querySelectorAll("link[rel=alternate][hreflang]").forEach((l) => l.remove());
  if (seo.alternates) {
    for (const [hreflang, href] of [["ro", seo.alternates.ro], ["en", seo.alternates.en], ["x-default", seo.alternates.ro]]) {
      const l = document.createElement("link");
      l.rel = "alternate";
      l.hreflang = hreflang;
      l.href = href;
      document.head.appendChild(l);
    }
  }

  document.head.querySelectorAll("script[data-seo]").forEach((s) => s.remove());
  for (const obj of seo.jsonLd) {
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.setAttribute("data-seo", "");
    s.textContent = JSON.stringify(obj);
    document.head.appendChild(s);
  }
}

/** Render inside the Router: applies the head tags for the current path on every navigation. */
export function SeoSync() {
  const { pathname } = useLocation();
  useEffect(() => {
    applySeo(getSeo(pathname));
  }, [pathname]);
  return null;
}
