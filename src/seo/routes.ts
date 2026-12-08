import { blogPosts } from "../data/blogPosts";

/**
 * Single source of truth for per-route <head> data.
 * Used both by the build-time prerender (scripts/prerender.mjs via entry-server)
 * and by the client-side useSeo hook, so crawlers and users see the same tags.
 *
 * Only publish facts that are shown on the site itself. Do not add ratings,
 * opening hours, postal code or coordinates until they are confirmed.
 */

export const SITE_URL = "https://www.thesquarechessclub.com";
const DEFAULT_IMAGE = `${SITE_URL}/images/banner/theSquare.jpg`;

type JsonLd = Record<string, unknown>;

export interface SeoData {
  title: string;
  description: string;
  canonical: string;
  image: string;
  ogType: "website" | "article";
  robots: string;
  jsonLd: JsonLd[];
}

const INDEX_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
const NOINDEX_ROBOTS = "noindex, follow";

const ORG_REF = { "@type": "Organization", name: "THE SQUARE Chess Club", url: SITE_URL };

const homeJsonLd: JsonLd[] = [
  {
    "@context": "https://schema.org",
    "@type": "SportsClub",
    "@id": `${SITE_URL}/#club`,
    name: "THE SQUARE Chess Club",
    alternateName: "Clubul de Șah THE SQUARE",
    image: DEFAULT_IMAGE,
    description:
      "Club de șah în București (Sector 2) cu cursuri de grup și lecții individuale pentru copii și adulți, la club și online.",
    url: SITE_URL,
    telephone: "+40742898793",
    email: "contact@thesquarechessclub.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Str. Corbeni 34",
      addressLocality: "București",
      addressRegion: "Sector 2",
      addressCountry: "RO",
    },
    priceRange: "260–380 lei/lună",
    sport: "Chess",
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Cursuri de Șah THE SQUARE",
    itemListElement: [
      {
        "@type": "Course",
        "@id": `${SITE_URL}/#cursuri-copii`,
        position: 1,
        name: "Grupă de șah pentru copii",
        description:
          "4 sesiuni lunare cu instructor (4 ore de curs), teme și verificarea exercițiilor. 260 lei/lună, 20% reducere pentru frați, prima ședință gratuită.",
        provider: ORG_REF,
        inLanguage: "ro",
        offers: { "@type": "Offer", price: "260", priceCurrency: "RON", category: "Abonament lunar" },
      },
      {
        "@type": "Course",
        "@id": `${SITE_URL}/#cursuri-adulti`,
        position: 2,
        name: "Grupă de șah pentru adulți",
        description:
          "4 sesiuni lunare cu instructor (6 ore de curs), la club sau online. 380 lei/lună, prima ședință gratuită.",
        provider: ORG_REF,
        inLanguage: "ro",
        offers: { "@type": "Offer", price: "380", priceCurrency: "RON", category: "Abonament lunar" },
      },
      {
        "@type": "Course",
        "@id": `${SITE_URL}/#lectii-individuale-copii`,
        position: 3,
        name: "Lecții individuale de șah pentru copii",
        description: "Lecții 1-la-1, la club sau online, de la 120 lei. 20% reducere pentru frați.",
        provider: ORG_REF,
        inLanguage: "ro",
      },
      {
        "@type": "Course",
        "@id": `${SITE_URL}/#lectii-individuale-adulti`,
        position: 4,
        name: "Lecții individuale de șah pentru adulți",
        description: "Lecții 1-la-1, la club sau online, de la 150 lei.",
        provider: ORG_REF,
        inLanguage: "ro",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Cât costă cursurile de șah la THE SQUARE?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Grupa de copii costă 260 lei/lună, iar grupa de adulți 380 lei/lună; prima ședință de grup este gratuită. Lecțiile individuale încep de la 120 lei pentru copii și de la 150 lei pentru adulți. Frații primesc 20% reducere.",
        },
      },
      {
        "@type": "Question",
        name: "Unde are loc cursul de șah?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "La clubul THE SQUARE din Str. Corbeni 34, Sector 2, București. Grupa de adulți și lecțiile individuale sunt disponibile și online, pe Google Meet.",
        },
      },
      {
        "@type": "Question",
        name: "Oferiți și cursuri de șah online?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Da. Grupa de adulți și lecțiile individuale pot fi urmate și online, pe Google Meet.",
        },
      },
      {
        "@type": "Question",
        name: "Cine sunt antrenorii?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Echipa include GM Levente Vajda (campion mondial U16, șapte Olimpiade de Șah pentru România), FM Călin Gheorghiu, WNM Georgiana Stanciu, Vlad Ghiță (Instructor Național FIDE), Cristiana Stanciu și Mustafa Hamdan.",
        },
      },
    ],
  },
];

const RO_MONTHS: Record<string, string> = {
  ianuarie: "01", februarie: "02", martie: "03", aprilie: "04", mai: "05", iunie: "06",
  iulie: "07", august: "08", septembrie: "09", octombrie: "10", noiembrie: "11", decembrie: "12",
};

/** "30 martie 2026" -> "2026-03-30"; returns undefined if it can't parse. */
export function toIsoDate(roDate: string): string | undefined {
  const m = roDate.trim().toLowerCase().match(/^(\d{1,2})\s+(\p{L}+)\s+(\d{4})$/u);
  if (!m || !RO_MONTHS[m[2]]) return undefined;
  return `${m[3]}-${RO_MONTHS[m[2]]}-${m[1].padStart(2, "0")}`;
}

const absImage = (img?: string) =>
  img ? `${SITE_URL}/${img.replace(/^\//, "")}` : DEFAULT_IMAGE;

export const BLOG_POST_IDS = blogPosts.ro.map((p) => p.id);

/** Routes that are prerendered to static HTML at build time. */
export const PRERENDER_ROUTES = [
  "/",
  "/blog",
  ...BLOG_POST_IDS.map((id) => `/blog/${id}`),
  "/privacy-policy",
  "/cookie-policy",
  "/terms-and-conditions",
  "/thank-you",
];

export const NOT_FOUND_SEO: SeoData = {
  title: "Pagina nu a fost găsită | THE SQUARE",
  description: "Pagina căutată nu există. Vezi cursurile de șah THE SQUARE din București.",
  canonical: `${SITE_URL}/`,
  image: DEFAULT_IMAGE,
  ogType: "website",
  robots: "noindex, nofollow",
  jsonLd: [],
};

export function getSeo(pathname: string): SeoData {
  const path = pathname.replace(/\/+$/, "") || "/";
  const base = { image: DEFAULT_IMAGE, ogType: "website" as const, robots: INDEX_ROBOTS, jsonLd: [] };

  if (path === "/") {
    return {
      ...base,
      title: "THE SQUARE - Cursuri de Șah București | Club Șah Copii și Adulți",
      description:
        "Club de șah în București (Sector 2): grupe pentru copii (260 lei/lună) și adulți (380 lei/lună), lecții individuale cu GM Levente Vajda și antrenori titrați, la club sau online. Prima ședință gratuită.",
      canonical: `${SITE_URL}/`,
      jsonLd: homeJsonLd,
    };
  }

  if (path === "/blog") {
    return {
      ...base,
      title: "Blog Șah - Articole, Strategii și Sfaturi | THE SQUARE București",
      description:
        "Articole despre șah, strategii de joc și sfaturi pentru începători și avansați, scrise de antrenorii THE SQUARE București.",
      canonical: `${SITE_URL}/blog`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Blogul THE SQUARE",
          url: `${SITE_URL}/blog`,
          publisher: ORG_REF,
          blogPost: blogPosts.ro.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${SITE_URL}/blog/${p.id}`,
            datePublished: toIsoDate(p.date),
            author: { "@type": "Person", name: p.author },
          })),
        },
      ],
    };
  }

  const blogMatch = path.match(/^\/blog\/(\d+)$/);
  if (blogMatch) {
    const post = blogPosts.ro.find((p) => p.id === Number(blogMatch[1]));
    if (!post) return NOT_FOUND_SEO;
    const url = `${SITE_URL}/blog/${post.id}`;
    const description = post.excerpt.length > 160 ? `${post.excerpt.slice(0, 157).trimEnd()}...` : post.excerpt;
    return {
      ...base,
      title: `${post.title} | THE SQUARE Blog`,
      description,
      canonical: url,
      image: absImage(post.image),
      ogType: "article",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          image: absImage(post.image),
          author: { "@type": "Person", name: post.author },
          publisher: {
            ...ORG_REF,
            logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo/square-logo.png` },
          },
          datePublished: toIsoDate(post.date),
          inLanguage: "ro",
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Acasă", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
            { "@type": "ListItem", position: 3, name: post.title, item: url },
          ],
        },
      ],
    };
  }

  const simple: Record<string, { title: string; description: string; robots?: string }> = {
    "/privacy-policy": {
      title: "Politica de confidențialitate | THE SQUARE",
      description: "Cum colectează și protejează THE SQUARE datele personale ale elevilor, părinților și vizitatorilor site-ului.",
    },
    "/cookie-policy": {
      title: "Politica de cookie-uri | THE SQUARE",
      description: "Ce cookie-uri folosește site-ul THE SQUARE și cum îți poți gestiona preferințele.",
    },
    "/terms-and-conditions": {
      title: "Termeni și condiții | THE SQUARE",
      description: "Termenii și condițiile de utilizare a site-ului și serviciilor clubului de șah THE SQUARE.",
    },
    "/thank-you": {
      title: "Mulțumim! | THE SQUARE",
      description: "Mesajul tău a fost trimis. Te contactăm în curând.",
      robots: NOINDEX_ROBOTS,
    },
  };
  const page = simple[path];
  if (page) {
    return {
      ...base,
      title: page.title,
      description: page.description,
      canonical: `${SITE_URL}${path}`,
      robots: page.robots ?? INDEX_ROBOTS,
    };
  }

  return NOT_FOUND_SEO;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Serialize JSON-LD safely for embedding inside a <script> tag. */
const jsonLdString = (obj: JsonLd) => JSON.stringify(obj).replace(/</g, "\\u003c");

/** Head tags for the static HTML produced at build time. */
export function renderHeadTags(seo: SeoData): string {
  const hreflang =
    seo.canonical === `${SITE_URL}/`
      ? [
          `<link rel="alternate" hreflang="ro" href="${SITE_URL}/" />`,
          `<link rel="alternate" hreflang="en" href="${SITE_URL}/?lang=en" />`,
          `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
        ]
      : [];
  return [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="${seo.robots}" />`,
    // A noindex page (404, thank-you) shouldn't point search engines at a canonical URL.
    ...(seo.robots.startsWith("noindex") ? [] : [`<link rel="canonical" href="${seo.canonical}" />`]),
    ...hreflang,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:url" content="${seo.canonical}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:image" content="${seo.image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${seo.image}" />`,
    ...seo.jsonLd.map((j) => `<script type="application/ld+json" data-seo>${jsonLdString(j)}</script>`),
  ].join("\n    ");
}
