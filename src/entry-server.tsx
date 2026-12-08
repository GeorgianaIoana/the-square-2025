/**
 * Build-time prerender entry. Bundled with `vite build --ssr` and called by
 * scripts/prerender.mjs to turn every public route into static HTML, so crawlers
 * and AI assistants that don't run JavaScript still see the full page content.
 */
import { prerenderToNodeStream } from "react-dom/static";
import App from "./App";
import { LanguageProvider } from "./contexts/LanguageContext";
import { getSeo, renderHeadTags, PRERENDER_ROUTES, NOT_FOUND_SEO, isEnglishPath } from "./seo/routes";

export { PRERENDER_ROUTES };

async function streamToString(stream: NodeJS.ReadableStream): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of stream) chunks.push(Buffer.from(chunk as Buffer));
  return Buffer.concat(chunks).toString("utf8");
}

export async function render(url: string): Promise<{ html: string; head: string; lang: "ro" | "en" }> {
  const lang = isEnglishPath(url) ? "en" : "ro";
  const { prelude } = await prerenderToNodeStream(
    <LanguageProvider initialLanguage={lang}>
      <App ssrLocation={url} />
    </LanguageProvider>,
  );
  const html = await streamToString(prelude);
  const seo = url === "/404" ? NOT_FOUND_SEO : getSeo(url);
  return { html, head: renderHeadTags(seo), lang };
}
