import type { ReactNode } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useLanguage } from "../contexts/LanguageContext";

/**
 * /sponsorizare and /en/sponsorizare — partners & sponsorship (copy in COPY.ro / COPY.en).
 * Copy is taken from "THE SQUARE – Prezentare parteneri 2026" (projects, what we offer,
 * next steps); the priced sponsorship packages were removed on purpose. Photos are cropped
 * from that deck.
 * Every call to action opens WhatsApp.
 */

const WHATSAPP = "40742898793";
const WA_URL = `https://wa.me/${WHATSAPP}`;

const IMG = "/images/sponsorizare";

/** "Ce putem oferi" section (offer cards + brand and venue logos), hidden at Geo's request. */
const SHOW_OFFER = false;

const BRANDS = [
  ["freshful", "Freshful"],
  ["tudor", "Tudor Personal Tailor"],
  ["kiddo-booj", "Kiddo Booj"],
  ["grain-trip", "Grain Trip"],
  ["urban-monkey", "Urban Monkey"],
  ["zenzy", "Zenzy"],
  ["ototo", "Ototo"],
  ["carturesti", "Cărturești"],
] as const;

const VENUES = [
  ["balls", "Balls"],
  ["loom68", "Loom 68"],
  ["ototo", "Ototo"],
  ["random-space", "Random Space"],
  ["random-house", "Random House"],
  ["eshte", "Eshte"],
  ["stamina", "Stamina"],
  ["dambovita", "Dâmbovița Apă Dulce"],
  ["nod-makerspace", "Nod Makerspace"],
  ["geniale", "Geniale Pizzeria"],
] as const;

const COPY = {
  ro: {
    heroTitle: "Vă invităm să faceți parte din povestea clubului de șah THE SQUARE",
    cta: "Doresc să contribui",
    ctaAria: "Doresc să contribui: scrieți-ne pe WhatsApp la 0742 898 793",
    heroLead:
      "Prin donație sau sponsorizare, firma dumneavoastră poate direcționa până la 20% din impozitul pe profit către proiectele educaționale ale clubului: Centrul de Excelență pentru copii, cursurile de șah pentru copiii din medii defavorizate, turneul Open THE SQUARE și serile tematice ale comunității.",
    heroCost:
      "Acest sprijin nu reprezintă un cost în plus pentru firmă: suma ar ajunge oricum la stat, ca impozit, iar astfel merge către un proiect pe care îl alegeți dumneavoastră.",
    projectsTitle: "Proiectele pe care le puteți susține",
    projectLinks: [
      "Centrul de Excelență pentru copii",
      "Șah pentru impact social",
      "Open THE SQUARE, turneul clubului",
      "Evenimente speciale THE SQUARE",
    ],
    heroAlt: "Jucător THE SQUARE la tabla de șah, la un turneu",

    excelTitle: "Centrul de Excelență pentru copii",
    excelAltA: "Marele Maestru Vajda Levente la o lecție cu copiii din Centrul de Excelență",
    excelAltB: "Copil concentrat la tabla de șah",
    excelText:
      "Proiectul nostru, Centrul de Excelență, s-a născut din dorința de a le oferi copiilor talentați o șansă reală la performanță, sub îndrumarea directă a Marelui Maestru Vajda Levente, fost campion mondial la juniori sub 16 ani și multiplu campion național la seniori.",
    excelCallout:
      "Susținând acest proiect, deveniți parteneri în visul acestor copii de a atinge excelența și de a demonstra că, prin muncă și îndrumare de elită, orice copil din comunitatea noastră, indiferent de posibilitățile financiare ale părinților, poate deveni performant.",

    socialTitle: "Șah pentru impact social",
    socialAltA: "Copii la cursul de șah din proiectul social",
    socialAltB: "Grupa de copii alături de profesori",
    socialAltC: "Copii rezolvând exerciții de șah",
    socialText:
      "Credem că fiecare copil merită să își descopere talentul. Educația prin șah dezvoltă gândirea strategică și oferă șanse egale. Prin cursurile noastre, copiii din medii defavorizate sunt încurajați să aibă răbdare și să creadă în ei înșiși.",
    beforeTitle: "Înainte",
    beforeText: "Copii retrași, care se concentrau cu greu și nu păreau interesați de lecții.",
    afterTitle: "După câteva luni",
    afterText:
      "Profesorul lor i-a apropiat de acest joc educativ. Au învățat să mute piesele și să rezolve singuri exerciții, se antrenează împreună și după cursuri și îl așteaptă cu drag în fiecare sâmbătă.",

    kidsTitle: "Ce le oferă șahul copiilor",
    kidsAltA: "Fetiță zâmbind la o lecție de șah",
    kidsAltB: "Copii jucând șah la club",
    kidsCards: [
      ["Concentrare și răbdare", "Își fac planuri și obiective."],
      ["Gândire logică", "Gândesc înainte să acționeze."],
      ["Fair-play și emoții", "Învață să câștige cu eleganță și să treacă peste o înfrângere."],
      ["Încredere în sine", "Fiecare progres le dă curaj, până la primul turneu."],
    ],
    quote: "„De când face șah, băiatul meu are rezultate mai bune la școală și abia așteaptă următoarea lecție.”",
    quoteBy: "mama lui Robert",

    openTitle: "Turneul nostru Open THE SQUARE pentru adulți",
    openAlt: "Sala turneului Open THE SQUARE, cu aproximativ 200 de jucători",
    openText:
      "La a doua ediție, în noiembrie 2026, turneul a reunit aproximativ 200 de jucători, în două competiții: șah rapid și blitz. Pentru ediția următoare căutăm un partener alături de care să oferim participanților o locație potrivită și fond de premiere.",

    eventsTitle: "Evenimente speciale",
    eventsAlts: [
      "Tablă de șah la lumina lumânărilor, la Queen’s Gambit Evening",
      "Invitați la Queen’s Gambit Evening",
      "Tablă de șah sub apă la Diving Chess",
      "Participanți la o seară tematică THE SQUARE",
    ],
    eventsText:
      "Pe lângă cursuri și turnee, organizăm seri tematice în care șahul devine prilej de întâlnire, într-un cadru ales cu grijă.",
    queensText: "O seară magică cu ținută elegantă, inspirată de serialul Queen's Gambit.",
    partners: "Parteneri",
    participants: "participanți",
    divingText: "Șah sub apă și networking.",

    offerTitle: "Ce putem oferi",
    offerCommunity: "Prezență în comunitate",
    offerCommunityLines: ["500 de membri pe WhatsApp", "5k urmăritori pe rețelele sociale"],
    offerMedia: "Materiale foto și video",
    offerMediaText: "Realizate la evenimente, alături de membrii comunității.",
    offerReport: "Raport final",
    offerReportLines: [
      "Raportare proiect",
      "Schimbările pe care proiectele noastre educaționale le aduc în viața participanților.",
    ],
    brandsTitle: "Branduri alături de care am lucrat",
    venuesTitle: "Locații care ne-au găzduit evenimentele",

    nextTitle: "Vă invităm să ne cunoaștem",
    nextLead: "și să aflați mai multe despre povestea noastră. ♥",
    step1Title: "O primă întâlnire",
    step1Text: "O discuție deschisă în care să ne cunoaștem.",
    step2Title: "O propunere personalizată",
    step2Text: "Un plan de parteneriat gândit împreună, în jurul valorilor comune.",
    phone: "Telefon",
    contactAlt: "Sala clubului THE SQUARE din Str. Corbeni 34",
  },
  en: {
    heroTitle: "We invite you to become part of the story of THE SQUARE chess club",
    cta: "I want to contribute",
    ctaAria: "I want to contribute: message us on WhatsApp at 0742 898 793",
    heroLead:
      "Under Romanian law, companies can direct up to 20% of their corporate income tax to non-profit projects through a donation or sponsorship. Yours can support the club's educational projects: the Centre of Excellence for children, chess classes for children from disadvantaged backgrounds, the Open THE SQUARE tournament and our community's themed evenings.",
    heroCost:
      "This support is not an extra cost for your company: the money would go to the state as tax anyway, and this way it goes to a project you choose.",
    projectsTitle: "Projects you can support",
    projectLinks: [
      "Centre of Excellence for children",
      "Chess for social impact",
      "Open THE SQUARE, the club's tournament",
      "THE SQUARE special events",
    ],
    heroAlt: "THE SQUARE player at the chessboard during a tournament",

    excelTitle: "Centre of Excellence for children",
    excelAltA: "Grandmaster Levente Vajda teaching children at the Centre of Excellence",
    excelAltB: "A child concentrating at the chessboard",
    excelText:
      "Our Centre of Excellence was born from the wish to give talented children a real chance at high performance, under the direct guidance of Grandmaster Levente Vajda, former World Under-16 Champion and multiple Romanian national champion.",
    excelCallout:
      "By supporting this project, you become a partner in these children's dream of reaching excellence, and in showing that with hard work and top-level coaching, any child in our community can perform at the highest level, whatever their parents can afford.",

    socialTitle: "Chess for social impact",
    socialAltA: "Children at a chess class in the social project",
    socialAltB: "The children's group with their teachers",
    socialAltC: "Children solving chess exercises",
    socialText:
      "We believe every child deserves to discover their talent. Learning chess builds strategic thinking and creates equal opportunities. In our classes, children from disadvantaged backgrounds learn patience and to believe in themselves.",
    beforeTitle: "Before",
    beforeText: "Withdrawn children who found it hard to concentrate and did not seem interested in lessons.",
    afterTitle: "A few months later",
    afterText:
      "Their teacher won them over to this educational game. They learned how the pieces move and now solve exercises on their own, practise together after class, and look forward to every Saturday.",

    kidsTitle: "What chess gives children",
    kidsAltA: "A girl smiling during a chess lesson",
    kidsAltB: "Children playing chess at the club",
    kidsCards: [
      ["Focus and patience", "They make plans and set goals."],
      ["Logical thinking", "They think before they act."],
      ["Fair play and emotions", "They learn to win gracefully and to get over a defeat."],
      ["Self-confidence", "Every step forward gives them courage, all the way to their first tournament."],
    ],
    quote: "“Since he started chess, my son does better at school and can't wait for his next lesson.”",
    quoteBy: "Robert's mother",

    openTitle: "Open THE SQUARE, our adult tournament",
    openAlt: "The Open THE SQUARE tournament hall, with about 200 players",
    openText:
      "Its second edition, in November 2026, brought together about 200 players in two competitions: rapid and blitz. For the next edition we are looking for a partner to help us offer players a suitable venue and a prize fund.",

    eventsTitle: "Special events",
    eventsAlts: [
      "A chessboard by candlelight at the Queen’s Gambit Evening",
      "Guests at the Queen’s Gambit Evening",
      "An underwater chessboard at Diving Chess",
      "Guests at a THE SQUARE themed evening",
    ],
    eventsText:
      "Alongside classes and tournaments, we host themed evenings where chess brings people together, in carefully chosen venues.",
    queensText: "A magical evening with an elegant dress code, inspired by The Queen's Gambit series.",
    partners: "Partners",
    participants: "guests",
    divingText: "Underwater chess and networking.",

    offerTitle: "What we can offer",
    offerCommunity: "Community reach",
    offerCommunityLines: ["500 members on WhatsApp", "5k followers on social media"],
    offerMedia: "Photo and video content",
    offerMediaText: "Shot at our events, together with community members.",
    offerReport: "Final report",
    offerReportLines: [
      "Project reporting",
      "The changes our educational projects bring to participants' lives.",
    ],
    brandsTitle: "Brands we have worked with",
    venuesTitle: "Venues that have hosted our events",

    nextTitle: "Let's get to know each other",
    nextLead: "and you can find out more about our story. ♥",
    step1Title: "A first meeting",
    step1Text: "An open conversation to get to know each other.",
    step2Title: "A tailored proposal",
    step2Text: "A partnership plan built together, around shared values.",
    phone: "Phone",
    contactAlt: "THE SQUARE club room at Str. Corbeni 34, Bucharest",
  },
} as const;

const PROJECT_ANCHORS = ["#centrul-de-excelenta", "#impact-social", "#open-the-square", "#evenimente"] as const;

export default function SponsorshipPage() {
  const { language } = useLanguage();
  const c = COPY[language];

  return (
    <div className="min-h-screen bg-[#001a00] text-[#a6b6e0] font-archivo">
      <Header />
      <main className="pt-24 sm:pt-32">
        {/* Intro */}
        <section className="px-4 pb-16 sm:pb-24">
          <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h1 className="text-3xl sm:text-5xl font-semibold leading-tight tracking-[0.02em] text-[#badad5]">
                {c.heroTitle}
              </h1>
              <p className="mt-6 text-lg sm:text-xl leading-relaxed tracking-[0.02em] max-w-xl text-[#badad5] font-medium">
                {c.heroLead}
              </p>
              <p className="mt-3 text-base sm:text-lg leading-relaxed tracking-[0.02em] max-w-xl text-[#badad5]">
                {c.heroCost}
              </p>
              <h2 className="mt-10 text-lg font-semibold text-[#badad5]">{c.projectsTitle}</h2>
              <ol className="mt-4 grid sm:grid-cols-2 gap-3">
                {PROJECT_ANCHORS.map((href, i) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="flex items-center gap-3 rounded-xl bg-[#B8C5E6] text-[#233d36] px-4 py-3 font-medium transition-all duration-200 hover:bg-white hover:shadow-lg"
                    >
                      <span className="flex-none w-7 h-7 rounded-full bg-[#233d36] text-[#badad5] text-sm font-semibold flex items-center justify-center">
                        {i + 1}
                      </span>
                      {c.projectLinks[i]}
                    </a>
                  </li>
                ))}
              </ol>
              <WhatsAppButton className="mt-8" />
            </div>
            <Photo src={`${IMG}/alaturi.webp`} alt={c.heroAlt} ratio="aspect-square" eager />
          </div>
        </section>

        {/* 1 · Centrul de Excelență */}
        <ProjectSection
          id="centrul-de-excelenta"
          number={1}
          title={c.excelTitle}
          photos={
            <PhotoPair
              a={{ src: `${IMG}/excel-a.webp`, alt: c.excelAltA, position: "50% 100%", trimTop: true }}
              b={{ src: `${IMG}/excel-b.webp`, alt: c.excelAltB, position: "50% 60%" }}
            />
          }
        >
          <p>{c.excelText}</p>
          <Callout>{c.excelCallout}</Callout>
        </ProjectSection>

        {/* 2 · Șah pentru impact social */}
        <ProjectSection
          id="impact-social"
          number={2}
          title={c.socialTitle}
          reverse
          photos={
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Photo src={`${IMG}/social-a.webp`} alt={c.socialAltA} ratio="aspect-[16/9]" className="col-span-2" />
              <Photo src={`${IMG}/social-b.webp`} alt={c.socialAltB} ratio="aspect-[5/4]" />
              <Photo src={`${IMG}/social-c.webp`} alt={c.socialAltC} ratio="aspect-[5/4]" />
            </div>
          }
        >
          <p>{c.socialText}</p>
          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            <Card title={c.beforeTitle}>{c.beforeText}</Card>
            <Card title={c.afterTitle} dark>
              {c.afterText}
            </Card>
          </div>
        </ProjectSection>

        {/* Ce le oferă șahul copiilor */}
        <section className="px-4 pb-16 sm:pb-24">
          <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 order-2 lg:order-1">
              <Photo src={`${IMG}/copii-a.webp`} alt={c.kidsAltA} ratio="aspect-[4/3]" />
              <Photo src={`${IMG}/copii-b.webp`} alt={c.kidsAltB} ratio="aspect-[4/3]" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#badad5]">{c.kidsTitle}</h2>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {c.kidsCards.map(([title, text]) => (
                  <Card key={title} title={title}>
                    {text}
                  </Card>
                ))}
              </div>
              <figure className="mt-6 border-l-2 border-[#badad5] pl-5">
                <blockquote className="text-base sm:text-lg leading-relaxed text-[#badad5]">{c.quote}</blockquote>
                <figcaption className="mt-2 text-sm">{c.quoteBy}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 3 · Open THE SQUARE */}
        <ProjectSection
          id="open-the-square"
          number={3}
          title={c.openTitle}
          photos={<Photo src={`${IMG}/open.webp`} alt={c.openAlt} ratio="aspect-[16/9]" />}
        >
          <p>{c.openText}</p>
        </ProjectSection>

        {/* 4 · Evenimente speciale */}
        <ProjectSection
          id="evenimente"
          number={4}
          title={c.eventsTitle}
          reverse
          photos={
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {(["ev-a", "ev-b", "ev-c", "ev-d"] as const).map((file, i) => (
                <Photo key={file} src={`${IMG}/${file}.webp`} alt={c.eventsAlts[i]} ratio="aspect-[5/4]" />
              ))}
            </div>
          }
        >
          <p>{c.eventsText}</p>
          <div className="mt-6 space-y-3">
            <div className="rounded-xl bg-[#B8C5E6] text-[#233d36] p-5 flex gap-5 items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-lg">Queen’s Gambit Evening</h3>
                <p className="mt-1 text-[15px] leading-relaxed">{c.queensText}</p>
                <p className="mt-2 text-sm text-[#3a5149]">{c.partners}: Freshful by eMAG · Tudor Tailor · Zenzy</p>
              </div>
              <div className="text-center flex-none">
                <span className="block text-3xl font-semibold leading-none">50</span>
                <span className="text-xs">{c.participants}</span>
              </div>
            </div>
            <Card title="Diving Chess">{c.divingText}</Card>
          </div>
        </ProjectSection>

        {/* Ce putem oferi (cards + brand/venue logos): hidden for now, set SHOW_OFFER to true to bring it back */}
        {SHOW_OFFER && (
          <section className="px-4 py-16 sm:py-24 border-t border-[#233d36]">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#badad5]">{c.offerTitle}</h2>
              <div className="mt-8 grid md:grid-cols-3 gap-4">
                <Card title={c.offerCommunity} large>
                  {c.offerCommunityLines[0]}
                  <br />
                  {c.offerCommunityLines[1]}
                </Card>
                <Card title={c.offerMedia} large>
                  {c.offerMediaText}
                </Card>
                <Card title={c.offerReport} large>
                  {c.offerReportLines[0]}
                  <br />
                  {c.offerReportLines[1]}
                </Card>
              </div>
              <LogoGrid title={c.brandsTitle} items={BRANDS} prefix="b" cols="lg:grid-cols-8" />
              <LogoGrid title={c.venuesTitle} items={VENUES} prefix="v" cols="lg:grid-cols-10" />
            </div>
          </section>
        )}

        {/* Următorul pas */}
        <section className="px-4 py-16 sm:py-24 border-t border-[#233d36]">
          <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#badad5]">{c.nextTitle}</h2>
              <p className="mt-3 text-base sm:text-lg">{c.nextLead}</p>
              <ol className="mt-8 grid sm:grid-cols-2 gap-4">
                <Step n={1} title={c.step1Title}>{c.step1Text}</Step>
                <Step n={2} title={c.step2Title}>{c.step2Text}</Step>
              </ol>
              <dl className="mt-8 grid grid-cols-[auto,1fr] gap-x-6 gap-y-2 text-[15px]">
                <dt className="text-[#badad5] font-medium">{c.phone}</dt>
                <dd>
                  <a href="tel:+40742898793" className="hover:text-[#badad5]">0742 898 793</a>
                </dd>
                <dt className="text-[#badad5] font-medium">Email</dt>
                <dd>
                  <a href="mailto:contact@thesquarechessclub.com" className="hover:text-[#badad5] break-all">contact@thesquarechessclub.com</a>
                </dd>
              </dl>
              <WhatsAppButton className="mt-8" />
            </div>
            <Photo src={`${IMG}/contact.webp`} alt={c.contactAlt} ratio="aspect-[5/6]" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

/* ---------- building blocks ---------- */

/** Opens WhatsApp; the label is a call to action, the number is listed in the contact section. */
function WhatsAppButton({ className = "" }: { className?: string }) {
  const { language } = useLanguage();
  const c = COPY[language];
  return (
    <a
      href={WA_URL}
      aria-label={c.ctaAria}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex h-12 items-center justify-center rounded-xl bg-gradient-to-r from-[#badad5] to-[#a6b6e0] px-7 font-bold text-[#233d36] shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 ${className}`}
    >
      {c.cta}
    </a>
  );
}

function ProjectSection({
  id,
  number,
  title,
  photos,
  reverse = false,
  children,
}: {
  id: string;
  number: number;
  title: string;
  photos: ReactNode;
  reverse?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className="px-4 py-16 sm:py-24 border-t border-[#233d36] scroll-mt-24">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className={reverse ? "lg:order-2" : ""}>
          <span className="inline-flex w-10 h-10 rounded-full border border-[#badad5]/60 text-[#badad5] font-semibold items-center justify-center">
            {number}
          </span>
          <h2 className="mt-4 text-2xl sm:text-4xl font-semibold leading-tight text-[#badad5]">{title}</h2>
          <div className="mt-5 text-base sm:text-lg leading-relaxed tracking-[0.02em]">{children}</div>
          <WhatsAppButton className="mt-8" />
        </div>
        <div className={reverse ? "lg:order-1" : ""}>{photos}</div>
      </div>
    </section>
  );
}

function Photo({
  src,
  alt,
  ratio,
  className = "",
  eager = false,
  position,
  trimTop = false,
}: {
  src: string;
  alt: string;
  ratio: string;
  className?: string;
  eager?: boolean;
  /** CSS object-position, to choose which part of the photo the crop keeps. */
  position?: string;
  /** Zoom in slightly from the bottom, to hide the white strip on top of the deck photos. */
  trimTop?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl shadow-[-10px_11px_35px_rgba(0,0,0,0.25)] ${ratio} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
        style={position ? { objectPosition: position, ...(trimTop ? { transform: "scale(1.07)", transformOrigin: "50% 100%" } : {}) } : undefined}
      />
    </div>
  );
}

type PairPhoto = { src: string; alt: string; position?: string; trimTop?: boolean };

/**
 * Two photos on a diagonal: `a` top left, `b` bottom right. Same tile size as the
 * Special events photos (half the column, 5:4).
 */
function PhotoPair({ a, b }: { a: PairPhoto; b: PairPhoto }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      <Photo src={a.src} alt={a.alt} ratio="aspect-[5/4]" position={a.position} trimTop={a.trimTop} className="col-start-1 row-start-1" />
      <Photo src={b.src} alt={b.alt} ratio="aspect-[5/4]" position={b.position} trimTop={b.trimTop} className="col-start-2 row-start-2" />
    </div>
  );
}

function Callout({ children }: { children: ReactNode }) {
  return (
    <p className="mt-6 rounded-xl bg-[#B8C5E6] text-[#233d36] p-5 sm:p-6 text-[15px] sm:text-base leading-relaxed font-medium">
      {children}
    </p>
  );
}

function Card({ title, children, dark = false, large = false }: { title: string; children: ReactNode; dark?: boolean; large?: boolean }) {
  return (
    <div className={`rounded-xl p-5 ${large ? "sm:p-6" : ""} ${dark ? "bg-[#233d36] text-[#badad5] ring-1 ring-[#badad5]/20" : "bg-[#B8C5E6] text-[#233d36]"}`}>
      <h3 className={`font-semibold ${large ? "text-lg" : "text-base"}`}>{title}</h3>
      <p className="mt-1.5 text-[15px] leading-relaxed">{children}</p>
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="rounded-xl bg-[#B8C5E6] text-[#233d36] p-5">
      <span className="w-9 h-9 rounded-full bg-[#badad5] flex items-center justify-center font-semibold">{n}</span>
      <h3 className="mt-3 font-semibold text-lg">{title}</h3>
      <p className="mt-1 text-[15px] leading-relaxed">{children}</p>
    </li>
  );
}

function LogoGrid({ title, items, prefix, cols }: { title: string; items: readonly (readonly [string, string])[]; prefix: string; cols: string }) {
  return (
    <div className="mt-12">
      <h3 className="text-lg font-semibold text-[#badad5]">{title}</h3>
      <ul className={`mt-4 grid grid-cols-3 sm:grid-cols-5 ${cols} gap-2.5 sm:gap-3`}>
        {items.map(([file, name]) => (
          <li key={file} className="rounded-xl bg-white overflow-hidden aspect-[3/2] flex items-center justify-center">
            <img
              src={`${IMG}/logos/${prefix}-${file}.webp`}
              alt={name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
