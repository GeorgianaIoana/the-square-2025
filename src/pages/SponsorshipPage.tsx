import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

/**
 * /sponsorizare — partners & sponsorship.
 * All copy is taken verbatim from "THE SQUARE – Prezentare parteneri 2026" (projects,
 * what we offer, sponsorship levels, next steps). Photos are cropped from that deck.
 * Every call to action opens WhatsApp.
 */

const WHATSAPP = "40742898793";
const wa = (topic?: string) =>
  `https://wa.me/${WHATSAPP}${topic ? `?text=${encodeURIComponent(`Bună! Parteneriat THE SQUARE: ${topic}`)}` : ""}`;

const IMG = "/images/sponsorizare";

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

const PACKAGES = [
  {
    tag: "Anual · cel mai complet",
    name: "Partener Principal",
    price: "10.000 € / an",
    lead: "Exclusivitate pe categorie de produse",
    rows: [
      ["Vizibilitate", "Logo principal la toate evenimentele, în tabăra 2027, pe tricouri și pe site"],
      ["Conținut", "Trei videoclipuri dedicate brandului, plus prezență în vlogul lunar al clubului"],
      ["Comunitate", "Un atelier de șah pentru echipa voastră și anunțuri lunare pe WhatsApp"],
      ["Raport", "Raport complet de impact, cu cifre și povești"],
    ],
    featured: true,
  },
  {
    tag: "Sezon · 6 luni",
    name: "Partener Oficial",
    price: "3.000 € / sezon",
    lead: "Prezență constantă în club",
    rows: [
      ["Vizibilitate", "Logo la serile sociale, la turneele din sezon și pe site"],
      ["Conținut", "Prezență în vlogul lunar al clubului"],
      ["Comunitate", "Anunțuri pe WhatsApp"],
      ["Raport", "Raport la final de sezon"],
    ],
    featured: false,
  },
  {
    tag: "Punctual",
    name: "Sponsor de Proiect",
    price: "1.000 € / proiect",
    lead: "Eveniment, tabără sau proiect social",
    rows: [
      ["Vizibilitate", "Numele brandului asociat evenimentului și logo pe site"],
      ["Conținut", "Un videoclip despre proiect și o postare comună"],
      ["Raport", "Fotografii și raport final"],
    ],
    featured: false,
  },
];

export default function SponsorshipPage() {
  return (
    <div className="min-h-screen bg-[#001a00] text-[#a6b6e0] font-archivo">
      <Header />
      <main className="pt-24 sm:pt-32">
        {/* Intro */}
        <section className="px-4 pb-16 sm:pb-24">
          <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h1 className="text-3xl sm:text-5xl font-semibold leading-tight tracking-[0.02em] text-[#badad5]">
                Vă invităm să ne fiți alături
              </h1>
              <p className="mt-6 text-base sm:text-lg leading-relaxed tracking-[0.03em] max-w-xl">
                Într-o lume tot mai digitală, care se mișcă în pas alert, clubul THE SQUARE dorește să ofere prin șah
                un context în care timpul încetinește pentru câteva momente, un loc în care răbdarea și strategia se
                cultivă mutare cu mutare. Vă invităm să fiți alături de noi în această misiune educativă și cu impact
                social.
              </p>
              <h2 className="mt-10 text-lg font-semibold text-[#badad5]">Proiectele pe care le puteți susține</h2>
              <ol className="mt-4 grid sm:grid-cols-2 gap-3">
                {[
                  ["#centrul-de-excelenta", "Centrul de Excelență pentru copii"],
                  ["#impact-social", "Șah pentru impact social"],
                  ["#open-the-square", "Open THE SQUARE, turneul clubului"],
                  ["#evenimente", "Evenimente speciale THE SQUARE"],
                ].map(([href, label], i) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="flex items-center gap-3 rounded-xl bg-[#B8C5E6] text-[#233d36] px-4 py-3 font-medium transition-all duration-200 hover:bg-white hover:shadow-lg"
                    >
                      <span className="flex-none w-7 h-7 rounded-full bg-[#233d36] text-[#badad5] text-sm font-semibold flex items-center justify-center">
                        {i + 1}
                      </span>
                      {label}
                    </a>
                  </li>
                ))}
              </ol>
              <WhatsAppButton className="mt-8" />
            </div>
            <Photo src={`${IMG}/alaturi.webp`} alt="Jucător THE SQUARE la tabla de șah, la un turneu" ratio="aspect-square" eager />
          </div>
        </section>

        {/* 1 · Centrul de Excelență */}
        <ProjectSection
          id="centrul-de-excelenta"
          number={1}
          title="Centrul de Excelență pentru copii"
          photos={
            <PhotoPair
              a={{ src: `${IMG}/excel-a.webp`, alt: "Marele Maestru Vajda Levente la o lecție cu copiii din Centrul de Excelență" }}
              b={{ src: `${IMG}/excel-b.webp`, alt: "Copil concentrat la tabla de șah" }}
            />
          }
        >
          <p>
            Proiectul nostru, Centrul de Excelență, s-a născut din dorința de a le oferi copiilor talentați o șansă
            reală la performanță, sub îndrumarea directă a Marelui Maestru Vajda Levente, fost campion mondial la juniori
            sub 16 ani și multiplu campion național la seniori.
          </p>
          <Callout>
            Susținând acest proiect, deveniți parteneri în visul acestor copii de a atinge excelența și de a demonstra
            că, prin muncă și îndrumare de elită, orice copil din comunitatea noastră, indiferent de posibilitățile
            financiare ale părinților, poate deveni performant.
          </Callout>
        </ProjectSection>

        {/* 2 · Șah pentru impact social */}
        <ProjectSection
          id="impact-social"
          number={2}
          title="Șah pentru impact social"
          reverse
          photos={
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Photo src={`${IMG}/social-a.webp`} alt="Copii la cursul de șah din proiectul social" ratio="aspect-[16/9]" className="col-span-2" />
              <Photo src={`${IMG}/social-b.webp`} alt="Grupa de copii alături de profesori" ratio="aspect-[5/4]" />
              <Photo src={`${IMG}/social-c.webp`} alt="Copii rezolvând exerciții de șah" ratio="aspect-[5/4]" />
            </div>
          }
        >
          <p>
            Credem că fiecare copil merită să își descopere talentul. Educația prin șah dezvoltă gândirea strategică și
            oferă șanse egale. Prin cursurile noastre, copiii din medii defavorizate sunt încurajați să aibă răbdare și
            să creadă în ei înșiși.
          </p>
          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            <Card title="Înainte">Copii retrași, care se concentrau cu greu și nu păreau interesați de lecții.</Card>
            <Card title="După câteva luni" dark>
              Profesorul lor i-a apropiat de acest joc educativ. Au învățat să mute piesele și să rezolve singuri
              exerciții, se antrenează împreună și după cursuri și îl așteaptă cu drag în fiecare sâmbătă.
            </Card>
          </div>
        </ProjectSection>

        {/* Ce le oferă șahul copiilor */}
        <section className="px-4 pb-16 sm:pb-24">
          <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 order-2 lg:order-1">
              <Photo src={`${IMG}/copii-a.webp`} alt="Fetiță zâmbind la o lecție de șah" ratio="aspect-[4/3]" />
              <Photo src={`${IMG}/copii-b.webp`} alt="Copii jucând șah la club" ratio="aspect-[4/3]" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#badad5]">Ce le oferă șahul copiilor</h2>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                <Card title="Concentrare și răbdare">Își fac planuri și obiective.</Card>
                <Card title="Gândire logică">Gândesc înainte să acționeze.</Card>
                <Card title="Fair-play și emoții">Învață să câștige cu eleganță și să treacă peste o înfrângere.</Card>
                <Card title="Încredere în sine">Fiecare progres le dă curaj, până la primul turneu.</Card>
              </div>
              <figure className="mt-6 border-l-2 border-[#badad5] pl-5">
                <blockquote className="text-base sm:text-lg leading-relaxed text-[#badad5]">
                  „De când face șah, băiatul meu are rezultate mai bune la școală și abia așteaptă următoarea lecție.”
                </blockquote>
                <figcaption className="mt-2 text-sm">mama lui Robert</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 3 · Open THE SQUARE */}
        <ProjectSection
          id="open-the-square"
          number={3}
          title="Turneul nostru Open THE SQUARE pentru adulți"
          photos={<Photo src={`${IMG}/open.webp`} alt="Sala turneului Open THE SQUARE, cu aproximativ 200 de jucători" ratio="aspect-[16/9]" />}
        >
          <p>
            La a doua ediție, în noiembrie 2026, turneul a reunit aproximativ 200 de jucători, în două competiții: șah
            rapid și blitz. Pentru ediția următoare căutăm un partener alături de care să oferim participanților o locație
            potrivită și fond de premiere.
          </p>
          <a
            href="https://www.openthesquare.ro/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-[#badad5] font-semibold underline underline-offset-4 decoration-[#badad5]/40 hover:decoration-[#badad5]"
          >
            openthesquare.ro
          </a>
        </ProjectSection>

        {/* 4 · Evenimente speciale */}
        <ProjectSection
          id="evenimente"
          number={4}
          title="Evenimente speciale"
          reverse
          photos={
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Photo src={`${IMG}/ev-a.webp`} alt="Tablă de șah la lumina lumânărilor, la Queen’s Gambit Evening" ratio="aspect-[5/4]" />
              <Photo src={`${IMG}/ev-b.webp`} alt="Invitați la Queen’s Gambit Evening" ratio="aspect-[5/4]" />
              <Photo src={`${IMG}/ev-c.webp`} alt="Tablă de șah sub apă la Diving Chess" ratio="aspect-[5/4]" />
              <Photo src={`${IMG}/ev-d.webp`} alt="Participanți la o seară tematică THE SQUARE" ratio="aspect-[5/4]" />
            </div>
          }
        >
          <p>
            Pe lângă cursuri și turnee, organizăm seri tematice în care șahul devine prilej de întâlnire, într-un cadru
            ales cu grijă.
          </p>
          <div className="mt-6 space-y-3">
            <div className="rounded-xl bg-[#B8C5E6] text-[#233d36] p-5 flex gap-5 items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-lg">Queen’s Gambit Evening</h3>
                <p className="mt-1 text-[15px] leading-relaxed">O seară magică cu ținută elegantă, inspirată de serialul Queen's Gambit.</p>
                <p className="mt-2 text-sm text-[#3a5149]">Parteneri: Freshful by eMAG · Tudor Tailor · Zenzy</p>
              </div>
              <div className="text-center flex-none">
                <span className="block text-3xl font-semibold leading-none">50</span>
                <span className="text-xs">participanți</span>
              </div>
            </div>
            <Card title="Diving Chess">Șah sub apă și networking.</Card>
          </div>
        </ProjectSection>

        {/* Ce putem oferi */}
        <section className="px-4 py-16 sm:py-24 border-t border-[#233d36]">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#badad5]">Ce putem oferi</h2>
            <div className="mt-8 grid md:grid-cols-3 gap-4">
              <Card title="Prezență în comunitate" large>
                500 de membri pe WhatsApp
                <br />
                5k urmăritori pe rețelele sociale
              </Card>
              <Card title="Materiale foto și video" large>
                Realizate la evenimente, alături de membrii comunității.
              </Card>
              <Card title="Raport final" large>
                Raportare proiect
                <br />
                Schimbările pe care proiectele noastre educaționale le aduc în viața participanților.
              </Card>
            </div>
            <LogoGrid title="Branduri alături de care am lucrat" items={BRANDS} prefix="b" cols="lg:grid-cols-8" />
            <LogoGrid title="Locații care ne-au găzduit evenimentele" items={VENUES} prefix="v" cols="lg:grid-cols-10" />
          </div>
        </section>

        {/* Niveluri de sponsorizare */}
        <section className="px-4 py-16 sm:py-24 border-t border-[#233d36] scroll-mt-24" id="pachete">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#badad5]">Niveluri de sponsorizare</h2>
              <p className="max-w-md text-[15px] leading-relaxed lg:text-right">
                În oricare dintre pachete, produsele voastre pot fi prezentate și oferite participanților la evenimente.
              </p>
            </div>
            <div className="mt-10 grid lg:grid-cols-3 gap-5 items-stretch">
              {PACKAGES.map((p) => (
                <article
                  key={p.name}
                  className={`flex flex-col rounded-2xl p-6 sm:p-8 ${
                    p.featured ? "bg-[#B8C5E6] text-[#233d36] ring-2 ring-[#badad5] shadow-2xl" : "bg-[#B8C5E6] text-[#233d36] shadow-lg"
                  }`}
                >
                  <p className="text-sm font-medium text-[#3a5149]">{p.tag}</p>
                  <h3 className="mt-2 text-xl sm:text-2xl font-semibold">{p.name}</h3>
                  <p className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">{p.price}</p>
                  <p className="mt-2 text-[15px] font-medium">{p.lead}</p>
                  <dl className="mt-6 divide-y divide-[#233d36]/15 border-t border-[#233d36]/15 flex-1">
                    {p.rows.map(([label, text]) => (
                      <div key={label} className="py-3.5">
                        <dt className="text-sm font-semibold">{label}</dt>
                        <dd className="mt-1 text-[15px] leading-relaxed">{text}</dd>
                      </div>
                    ))}
                  </dl>
                  <a
                    href={wa(p.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 text-[15px] font-semibold transition-all duration-200 ${
                      p.featured
                        ? "bg-[#233d36] text-[#badad5] hover:bg-[#1b302a] shadow-md"
                        : "bg-white text-[#233d36] ring-1 ring-[#233d36]/20 hover:ring-[#233d36]/50 hover:shadow-md"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    {p.name}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Următorul pas */}
        <section className="px-4 py-16 sm:py-24 border-t border-[#233d36]">
          <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#badad5]">Vă invităm să ne cunoaștem</h2>
              <p className="mt-3 text-base sm:text-lg">și să aflați mai multe despre povestea noastră. ♥</p>
              <ol className="mt-8 grid sm:grid-cols-2 gap-4">
                <Step n={1} title="O primă întâlnire">O discuție deschisă în care să ne cunoaștem.</Step>
                <Step n={2} title="O propunere personalizată">Un plan de parteneriat gândit împreună, în jurul valorilor comune.</Step>
              </ol>
              <dl className="mt-8 grid grid-cols-[auto,1fr] gap-x-6 gap-y-2 text-[15px]">
                <dt className="text-[#badad5] font-medium">Telefon</dt>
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
            <Photo src={`${IMG}/contact.webp`} alt="Sala clubului THE SQUARE din Str. Corbeni 34" ratio="aspect-[5/6]" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

/* ---------- building blocks ---------- */

function WhatsAppButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={wa()}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#badad5] to-[#a6b6e0] px-7 font-bold text-[#233d36] shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 ${className}`}
    >
      <MessageCircle className="w-5 h-5" aria-hidden="true" />
      WhatsApp · 0742 898 793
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
}: {
  src: string;
  alt: string;
  ratio: string;
  className?: string;
  eager?: boolean;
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
      />
    </div>
  );
}

function PhotoPair({ a, b }: { a: { src: string; alt: string }; b: { src: string; alt: string } }) {
  return (
    <div className="grid grid-cols-5 gap-3 sm:gap-4 items-end">
      <Photo src={a.src} alt={a.alt} ratio="aspect-[4/3]" className="col-span-3" />
      <Photo src={b.src} alt={b.alt} ratio="aspect-[10/9]" className="col-span-2" />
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
