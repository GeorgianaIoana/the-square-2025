import { blogPosts } from "../data/blogPosts";

/**
 * Single source of truth for per-route <head> data.
 * Used both by the build-time prerender (scripts/prerender.mjs via entry-server)
 * and by the client-side useSeo hook, so crawlers and users see the same tags.
 *
 * Only publish facts that are shown on the site itself. Do not add ratings or
 * opening hours until they are confirmed (the class schedule is not opening hours).
 */

export const SITE_URL = "https://www.thesquarechessclub.com";
const DEFAULT_IMAGE = `${SITE_URL}/images/club/echipa-the-square-og.jpg`;

type JsonLd = Record<string, unknown>;

export interface SeoData {
  title: string;
  description: string;
  canonical: string;
  image: string;
  ogType: "website" | "article";
  robots: string;
  jsonLd: JsonLd[];
  lang: "ro" | "en";
  /** Alt text for the share image (og:image:alt). */
  imageAlt?: string;
  /** Blog posts: Open Graph article metadata. */
  article?: { publishedTime?: string; author: string };
  /** Romanian/English versions of the same page, for hreflang links. */
  alternates?: { ro: string; en: string };
}

const INDEX_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
const NOINDEX_ROBOTS = "noindex, follow";

/** Points to the Organization defined in index.html, so every page describes the same club. */
const ORG_REF = { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "THE SQUARE Chess Club", url: SITE_URL };

/** Coaches as shown in the Team section, so searches for their names lead to the club. */
const coach = (name: string, jobTitle: string, honorificPrefix?: string): JsonLd => ({
  "@type": "Person",
  name,
  jobTitle,
  ...(honorificPrefix ? { honorificPrefix } : {}),
  worksFor: { "@id": `${SITE_URL}/#organization` },
});
const COACHES: JsonLd[] = [
  coach("Levente Vajda", "Antrenor de șah, mentor pentru performanță", "GM"),
  coach("Georgiana Stanciu", "Co-fondatoare și antrenoare de șah", "WNM"),
  coach("Cristiana Stanciu", "Co-fondatoare și antrenoare de șah"),
  coach("Vlad Ghiță", "Antrenor de șah, Instructor Național FIDE"),
  coach("Mustafa Hamdan", "Antrenor de șah"),
  coach("Daniel Marțian", "Antrenor de șah", "NM"),
  coach("Cosmin Gulie", "Antrenor de șah"),
  coach("Răzvan Tudoroiu", "Antrenor de șah"),
];

const clubVideo = (en: boolean): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: en
    ? "What a National Team Chess Championship Is Like | THE SQUARE"
    : "Cum este la un Campionat Național de Șah pe Echipe | THE SQUARE",
  description: en
    ? "ACS THE SQUARE took part in the Romanian National Team Chess Championship for the first time. A look inside the tournament."
    : "Echipa ACS THE SQUARE a participat în premieră la Campionatul Național de Șah pe Echipe. Experiența noastră din interiorul turneului.",
  thumbnailUrl: [`${SITE_URL}/images/club/video-campionat-echipe.webp`, "https://i.ytimg.com/vi/U2gGtYwXNZ4/maxresdefault.jpg"],
  uploadDate: "2026-11-23T13:37:41-08:00",
  duration: "PT9M21S",
  contentUrl: "https://www.youtube.com/watch?v=U2gGtYwXNZ4",
  embedUrl: "https://www.youtube-nocookie.com/embed/U2gGtYwXNZ4",
  inLanguage: "ro",
  publisher: { "@type": "Organization", name: "THE SQUARE Chess Club", url: SITE_URL },
});

const homeJsonLd: JsonLd[] = [
  clubVideo(false),
  {
    "@context": "https://schema.org",
    "@type": "SportsClub",
    "@id": `${SITE_URL}/#club`,
    name: "THE SQUARE Chess Club",
    alternateName: ["Clubul de Șah THE SQUARE", "Club de șah THE SQUARE București", "ACS THE SQUARE", "The Square Chess Studio"],
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    keywords: "club de șah București, cursuri de șah copii, cursuri de șah adulți, lecții de șah, școală de șah Sector 2, șah online",
    areaServed: { "@type": "City", name: "București" },
    employee: COACHES,
    image: DEFAULT_IMAGE,
    description:
      "Club de șah în București (Sector 2) cu cursuri de grup și lecții individuale pentru copii și adulți, la club și online.",
    url: SITE_URL,
    telephone: "+40742898793",
    email: "contact@thesquarechessclub.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Str. Corbeni 34",
      postalCode: "020784",
      addressLocality: "București",
      addressRegion: "Sector 2",
      addressCountry: "RO",
    },
    // Location of the club's own OpenStreetMap entry ("The Square", Strada Corbeni 34).
    geo: { "@type": "GeoCoordinates", latitude: 44.43945, longitude: 26.11462 },
    hasMap: "https://www.google.com/maps/search/?api=1&query=ACS+THE+SQUARE+Strada+Corbeni+34+Bucuresti",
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
          text: "Echipa include GM Levente Vajda (campion mondial U16, șapte Olimpiade de Șah pentru România), WNM Georgiana Stanciu, Vlad Ghiță (Instructor Național FIDE), Cristiana Stanciu, Mustafa Hamdan, NM Daniel Marțian, Cosmin Gulie și Răzvan Tudoroiu.",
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

const EN_MONTHS: Record<string, string> = {
  january: "01", february: "02", march: "03", april: "04", may: "05", june: "06",
  july: "07", august: "08", september: "09", october: "10", november: "11", december: "12",
};

/** "March 30, 2026" -> "2026-03-30". */
function enToIsoDate(enDate: string): string | undefined {
  const m = enDate.trim().toLowerCase().match(/^([a-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (!m || !EN_MONTHS[m[1]]) return undefined;
  return `${m[3]}-${EN_MONTHS[m[1]]}-${m[2].padStart(2, "0")}`;
}

/** Google wants a full datetime with timezone: "2026-02-20" -> "2026-02-20T10:00:00+02:00" (Bucharest time, DST-aware). */
const withTime = (isoDate?: string) => {
  if (!isoDate) return undefined;
  const offset = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Bucharest", timeZoneName: "longOffset" })
    .formatToParts(new Date(`${isoDate}T10:00:00Z`))
    .find((p) => p.type === "timeZoneName")?.value.replace("GMT", "") || "+02:00";
  return `${isoDate}T10:00:00${offset}`;
};

const absImage = (img?: string) =>
  img ? `${SITE_URL}/${img.replace(/^\//, "")}` : DEFAULT_IMAGE;

export const BLOG_POST_IDS = blogPosts.ro.map((p) => p.id);

/** Routes that are prerendered to static HTML at build time. */
export const PRERENDER_ROUTES = [
  "/",
  "/blog",
  ...BLOG_POST_IDS.map((id) => `/blog/${id}`),
  "/en",
  "/en/blog",
  ...BLOG_POST_IDS.map((id) => `/en/blog/${id}`),
  "/programare",
  "/en/programare",
  "/sponsorizare",
  "/en/sponsorizare",
  "/privacy-policy",
  "/cookie-policy",
  "/terms-and-conditions",
  "/thank-you",
];

/** true for /en and anything under /en/ */
export const isEnglishPath = (pathname: string) => pathname === "/en" || pathname.startsWith("/en/");

export const NOT_FOUND_SEO: SeoData = {
  title: "Pagina nu a fost găsită | THE SQUARE",
  description: "Pagina căutată nu există. Vezi cursurile de șah THE SQUARE din București.",
  canonical: `${SITE_URL}/`,
  image: DEFAULT_IMAGE,
  ogType: "website",
  robots: "noindex, nofollow",
  jsonLd: [],
  lang: "ro",
};

const homeJsonLdEn: JsonLd[] = [
  clubVideo(true),
  {
    ...homeJsonLd.find((j) => j["@type"] === "SportsClub"),
    description:
      "Chess club in Bucharest (Sector 2) offering group classes and private lessons for kids and adults, at the club and online.",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much do chess classes at THE SQUARE cost?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Kids group classes cost 260 RON/month and adult group classes 380 RON/month; the first group session is free. Private lessons start at 120 RON for kids and 150 RON for adults. Siblings get a 20% discount.",
        },
      },
      {
        "@type": "Question",
        name: "Where are the classes held?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "At THE SQUARE club, Str. Corbeni 34, Sector 2, Bucharest. Adult group classes and private lessons are also available online via Google Meet.",
        },
      },
      {
        "@type": "Question",
        name: "Are classes available in English?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Coaches such as Mustafa Hamdan teach in Romanian, English and Arabic; ask when you book.",
        },
      },
    ],
  },
];

const breadcrumb = (items: { name: string; item: string }[]): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, idx) => ({ "@type": "ListItem", position: idx + 1, ...it })),
});

/**
 * Hand-written search titles (≤60 chars) and descriptions (≤155 chars) for blog posts,
 * so Google doesn't truncate them or cut the excerpt mid-word.
 */
const POST_SEO: Record<"ro" | "en", Record<number, { title: string; description: string }>> = {
  ro: {
    1: {
      title: "The Rating Revolution: cartea lui Vlad Ghiță despre FIDE",
      description: "O analiză a datelor FIDE 2021–2025 care arată de ce ratingul nu mai înseamnă același lucru peste tot. Cartea are o prefață de GM Levon Aronian.",
    },
    2: {
      title: "Șahul și medicina sportivă: pregătirea fizică a șahistului",
      description: "Dr. Irina Tecioiu explică de ce șahul solicită corpul ca un sport de anduranță și ce exerciții ajută: cardio, postură, ochi și respirație.",
    },
    3: {
      title: "Cum să înveți deschiderile la șah fără memorare oarbă",
      description: "Vlad Ghiță, Instructor FIDE, arată cum să-ți construiești un repertoriu de deschideri pe care îl înțelegi, nu doar îl memorezi. Pași concreți.",
    },
    5: {
      title: "Interviu Modern Dads: ce îi învață șahul pe copii",
      description: "Georgiana Stanciu, la Modern Dads: de la ce vârstă pot începe copiii șahul, cum învață să piardă și cum îi pot sprijini părinții.",
    },
    4: {
      title: "Redescoperirea șahului într-o lume digitală | THE SQUARE",
      description: "Cum e să revii la șah după ani de pauză, în epoca aplicațiilor și a partidelor online. O poveste personală despre întoarcerea la tablă.",
    },
  },
  en: {
    1: {
      title: "Why Chess Ratings Don't Mean What They Used To",
      description: "\"The Rating Revolution\" analyses FIDE data from 2021–2025 and shows why a rating no longer means the same everywhere. Foreword by GM Levon Aronian.",
    },
    2: {
      title: "Chess and Sports Medicine: Physical Training for Chess",
      description: "Dr. Irina Tecioiu explains why chess strains the body like an endurance sport and which exercises help: cardio, posture, eye focus and breathing.",
    },
    3: {
      title: "How to Learn Chess Openings Without Blind Memorizing",
      description: "FIDE instructor Vlad Ghiță shows how to build an opening repertoire you understand instead of memorize, with concrete steps for every player.",
    },
    5: {
      title: "Modern Dads interview: what chess teaches children",
      description: "Georgiana Stanciu talks to Modern Dads about when children can start chess, how they learn to lose and how parents can support them.",
    },
    4: {
      title: "The Rediscovery of Chess in a Digital World | THE SQUARE",
      description: "What it is like to return to chess after years away, in the age of apps and online games. A personal story about coming back to the board.",
    },
  },
};

export function getSeo(pathname: string): SeoData {
  const full = pathname.replace(/\/+$/, "") || "/";
  const en = isEnglishPath(full);
  const lang: "ro" | "en" = en ? "en" : "ro";
  // Path without the /en prefix, so both languages share one route table.
  const path = en ? full.slice(3) || "/" : full;
  const roUrl = `${SITE_URL}${path === "/" ? "/" : path}`;
  const enUrl = `${SITE_URL}/en${path === "/" ? "" : path}`;
  const self = en ? enUrl : roUrl;
  const base = {
    image: DEFAULT_IMAGE,
    ogType: "website" as const,
    robots: INDEX_ROBOTS,
    jsonLd: [] as JsonLd[],
    lang,
    imageAlt: en ? "THE SQUARE chess club team in Bucharest" : "Echipa clubului de șah THE SQUARE din București",
    canonical: self,
    alternates: { ro: roUrl, en: enUrl },
  };
  const homeUrl = en ? `${SITE_URL}/en` : `${SITE_URL}/`;
  const blogUrl = en ? `${SITE_URL}/en/blog` : `${SITE_URL}/blog`;
  const posts = blogPosts[lang];

  if (path === "/") {
    return en
      ? {
          ...base,
          title: "Chess Classes in Bucharest for Kids & Adults | THE SQUARE",
          description:
            "Chess club in Bucharest, Sector 2: kids groups (260 RON/month), adult groups (380 RON/month) and private lessons, at the club or online. First session free.",
          jsonLd: homeJsonLdEn,
        }
      : {
          ...base,
          title: "Club de Șah București · Cursuri Copii și Adulți | THE SQUARE",
          description:
            "Club de șah în București, Sector 2: grupe pentru copii (260 lei/lună) și adulți (380 lei/lună), lecții individuale, la club sau online. Prima ședință gratuită.",
          jsonLd: homeJsonLd,
        };
  }

  if (path === "/blog") {
    return {
      ...base,
      title: en
        ? "Chess Blog: Strategies & Tips | THE SQUARE Bucharest"
        : "Blog de Șah: Strategii și Sfaturi | THE SQUARE București",
      description: en
        ? "Chess articles, game strategies and tips for beginners and advanced players, written by THE SQUARE Bucharest coaches."
        : "Articole despre șah, strategii de joc și sfaturi pentru începători și avansați, scrise de antrenorii THE SQUARE București.",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Blog",
          name: en ? "THE SQUARE Blog" : "Blogul THE SQUARE",
          url: blogUrl,
          inLanguage: lang,
          publisher: ORG_REF,
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${blogUrl}/${p.id}`,
            datePublished: withTime(en ? enToIsoDate(p.date) : toIsoDate(p.date)),
            author: { "@type": "Person", name: p.author },
          })),
        },
      ],
    };
  }

  const blogMatch = path.match(/^\/blog\/(\d+)$/);
  if (blogMatch) {
    const post = posts.find((p) => p.id === Number(blogMatch[1]));
    if (!post) return NOT_FOUND_SEO;
    const url = `${blogUrl}/${post.id}`;
    const custom = POST_SEO[lang][post.id];
    const description =
      custom?.description ??
      (post.excerpt.length > 155 ? `${post.excerpt.slice(0, 152).replace(/\s+\S*$/, "")}…` : post.excerpt);
    return {
      ...base,
      // Keep titles short enough not to be cut off in search results.
      title: custom?.title ?? (post.title.length > 45 ? post.title : `${post.title} | THE SQUARE Blog`),
      description,
      image: absImage(post.image),
      imageAlt: post.title,
      ogType: "article",
      article: { publishedTime: withTime(en ? enToIsoDate(post.date) : toIsoDate(post.date)), author: post.author },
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
          datePublished: withTime(en ? enToIsoDate(post.date) : toIsoDate(post.date)),
          inLanguage: lang,
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
        },
        breadcrumb([
          { name: en ? "Home" : "Acasă", item: homeUrl },
          { name: "Blog", item: blogUrl },
          { name: post.title, item: url },
        ]),
      ],
    };
  }

  if (path === "/programare") {
    return {
      ...base,
      title: en ? "Book a Chess Class | THE SQUARE Bucharest" : "Programează-te la un curs de șah | THE SQUARE",
      description: en
        ? "Choose in person or online, group or private lessons, kids or adults, and your coach. We will get back to you soon."
        : "Alege fizic sau online, grupă sau individual, copii sau adulți și antrenorul preferat. Te contactăm în curând.",
    };
  }

  if (path === "/sponsorizare") {
    return {
      ...base,
      title: en ? "Sponsorship and Partnerships | THE SQUARE" : "Sponsorizare și parteneriate | THE SQUARE",
      description: en
        ? "Support THE SQUARE's educational chess projects in Bucharest. Romanian companies can direct up to 20% of their corporate income tax to them through a donation or sponsorship."
        : "Vă invităm să fiți alături de noi în această misiune educativă și cu impact social. Proiectele pe care le puteți susține prin donație sau sponsorizare, din până la 20% din impozitul pe profit.",
    };
  }

  // Policy pages exist only in Romanian.
  if (en) return NOT_FOUND_SEO;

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
      robots: page.robots ?? INDEX_ROBOTS,
      alternates: undefined,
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
  const hreflang = seo.alternates
    ? [
        `<link rel="alternate" hreflang="ro" href="${seo.alternates.ro}" />`,
        `<link rel="alternate" hreflang="en" href="${seo.alternates.en}" />`,
        `<link rel="alternate" hreflang="x-default" href="${seo.alternates.ro}" />`,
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
    ...(seo.imageAlt ? [`<meta property="og:image:alt" content="${esc(seo.imageAlt)}" />`] : []),
    ...(seo.article?.publishedTime ? [`<meta property="article:published_time" content="${seo.article.publishedTime}" />`] : []),
    ...(seo.article ? [`<meta property="article:author" content="${esc(seo.article.author)}" />`] : []),
    `<meta property="og:locale" content="${seo.lang === "en" ? "en_US" : "ro_RO"}" />`,
    ...(seo.alternates ? [`<meta property="og:locale:alternate" content="${seo.lang === "en" ? "ro_RO" : "en_US"}" />`] : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${seo.image}" />`,
    ...seo.jsonLd.map((j) => `<script type="application/ld+json" data-seo>${jsonLdString(j)}</script>`),
  ].join("\n    ");
}
