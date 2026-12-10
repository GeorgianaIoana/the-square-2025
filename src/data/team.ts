/** Coaches shown in the Team section and in the booking form. */
export interface TeamMember {
  name: string;
  title: string;
  /** English title, when `title` is in Romanian. */
  titleEn?: string;
  description: string;
  /** English bio shown on /en. */
  descriptionEn?: string;
  image: string;
  /** Small square photo used in the booking form. */
  avatar: string;
  /** Who and how they teach; the booking form only offers coaches matching the client's answers. */
  audiences: Audience[];
  formats: Format[];
  /** false: offered in the booking form only, not shown in the Team section (e.g. no bio yet). */
  showInTeam?: boolean;
}

export type Audience = "copii" | "adulti";
export type Format = "fizic" | "online";

export const teamMembersData: TeamMember[] = [
  {
    name: "GM Levente Vajda",
    title: "Mentor pentru Performanță",
    description: `Mare Maestru Internațional cu un palmares de excepție, Levente Vajda este multiplu campion național și internațional, remarcându-se la cel mai înalt nivel prin titlul de Campion Mondial (U16) și prin reprezentarea României la nu mai puțin de șapte Olimpiade de Șah. Aceste distincții sunt dovada unei înțelegeri profunde a jocului, o experiență vastă pe care acum o pune cu generozitate la dispoziția tinerilor șahiști de performanță.

Levente este un mentor care crede cu tărie în potențialul noii generații, lucrând cu o seriozitate rară pentru a îmbina rigoarea marilor competiții cu dorința sinceră de a vedea în ochii elevilor săi aceeași sclipire a succesului pe care el a trăit-o pe podiumurile lumii. Alegând să studieze cu el, copiii nu primesc doar lecții de șah, ci preiau disciplina și viziunea unui campion autentic, dedicat trup și suflet formării viitoarei elite.`,
    titleEn: "Performance Mentor",
    descriptionEn: "An International Grandmaster with an outstanding record, Levente Vajda is a multiple national and international champion. He reached the highest level with the World Youth Championship title (U16) and represented Romania at no fewer than seven Chess Olympiads. These achievements reflect a deep understanding of the game, a wealth of experience he now generously shares with young competitive players.\n\nLevente is a mentor who firmly believes in the potential of the new generation. He works with rare dedication, combining the rigour of top-level competition with a sincere wish to see in his students the same spark of success he felt on the world's podiums. Studying with him, children receive more than chess lessons: they take on the discipline and vision of a true champion, fully devoted to training the next elite.",
    image: "images/gallery/Vajda.webp",
    avatar: "/images/team/avatars/vajda.webp",
    audiences: ["copii"],
    formats: ["fizic"],
  },
  {
    name: "WNM Georgiana Stanciu",
    title: "CO-FOUNDER & CHESS TRAINER",
    description: `Cele mai importante rezultate internaționale ale ei sunt:  locul 8 la Campionatul Mondial de șah clasic din Rusia 2016, locul 4 la Mondialele școlare din Thailanda 2015 și locul 9 la Campionatul European de șah clasic în Muntenegru 2009. Elo-ul ei fide de vârf a fost 2054, la vârsta de 16 ani, iar titlul său în prezent este de WNM (maestră națională). Are 8 ani experiență de predarea șahului, iar din 2024 lucrează, de asemenea, ca Web Developer și UX/UI Designer. Georgiana a început șahul la vârsta de 6 ani, la clubul copiilor, unde sora ei participa adesea, alături de un antrenor foarte implicat în performanța copiilor. La doar 7 ani, devine campioană națională, iar copilaria ei își schimbă direcția într-o călătorie interesantă la campionatele europene și mondiale, plină de amintiri frumoase din țările străine, alături de colegi care reprezentau Romania. Șahul face parte din identitatea ei, căci a crescut pe cele 64 de pătrățele și îi este profund recunoscătoare acestui sport, care i-a șlefuit personalitatea. Astfel, la inițiativa Cristianei, dorește să îmbrățișeze Bucureștiul cu pasiunea ei și să ofere o platformă de instruire profesionistă pentru jucătorii de șah, la fel cum a beneficiat și ea ca junioară. A ocupat în fiecare an un loc pe podiumul național la șah clasic și rapid individual, însă locul 1 a fost obținut la categoriile fete sub 8 (2006, CN Predeal), fete sub 12 (2011, CN Voineasa), fete sub 18 ani (2016, CN Călimănești) și fete sub 20 ani (2018, CN Călimănești). 
 `,
    // "-v2": new photo under a new name, because /images is cached as immutable for a year.
    descriptionEn: "Her most important international results are 8th place at the World Classical Chess Championship in Russia (2016), 4th place at the World School Championships in Thailand (2015) and 9th place at the European Classical Chess Championship in Montenegro (2009). Her peak FIDE rating was 2054, at the age of 16, and her current title is WNM (Woman National Master). She has 8 years of experience teaching chess, and since 2024 she has also worked as a Web Developer and UX/UI Designer.\n\nGeorgiana started chess at the age of 6, at the children's club her sister often attended, with a coach very involved in the children's progress. At just 7 she became national champion, and her childhood turned into a journey to European and World championships, full of lovely memories from abroad alongside teammates representing Romania. Chess is part of who she is: she grew up on the 64 squares and is deeply grateful to this sport, which shaped her personality. So, at Cristiana's initiative, she wants to share her passion with Bucharest and offer chess players professional training, just as she benefited from as a junior.\n\nEvery year she earned a place on the national podium in individual classical and rapid chess, winning first place in the girls' U8 (2006, Predeal), U12 (2011, Voineasa), U18 (2016, Călimănești) and U20 (2018, Călimănești) categories.",
    image: "images/team/georgiana-v2.webp",
    avatar: "/images/team/avatars/georgiana-v2.webp",
    audiences: ["copii"],
    formats: ["fizic", "online"],
  },

  {
    name: "Vlad Ghiță",
    title: "CHESS TRAINER",
    description: `Cu o experiență de peste 17 ani în șahul de performanță, Vlad Ghiță a disputat peste 800 de partide în turnee internaționale. Este Instructor Național FIDE din 2022 și Arbitru Național din 2025, statut care reflectă atât angajamentul său față de șah, cât și dorința de a contribui activ la formarea altor jucători.
De-a lungul carierei, a obținut rezultate deosebite, printre care se numără: câștigarea premiului U2000 la Campionatul Național de Amatori al României (2025), victoria în Semifinala Campionatului Național al României (2021), locul I la categoria U1900 în cadrul turneului Mid-America Open (2017), precum și atingerea celui mai înalt rating FIDE personal, 2021.
Este apreciat pentru abordarea sa structurată, formularea de planuri clare și stăpânirea finalurilor practice – în special cele de turnuri. În cadrul lecțiilor, pune accent pe înțelegerea principiilor strategice, recunoașterea pozițiilor-cheie și dezvoltarea gândirii autonome, astfel încât elevii să capete încredere în propriile decizii și să performeze în condiții reale de joc.
În afara șahului, Vlad este pasionat de muzica clasică, tenisul de masă și descoperirea diversității culturale și gastronomice din întreaga lume – pasiuni care reflectă curiozitatea, echilibrul și profunzimea cu care abordează tot ceea ce face.`,
    descriptionEn: "With more than 17 years of experience in competitive chess, Vlad Ghiță has played over 800 games in international tournaments. He has been a FIDE National Instructor since 2022 and a National Arbiter since 2025, roles that reflect both his commitment to chess and his wish to help train other players.\n\nHis results include the U2000 prize at the Romanian National Amateur Championship (2025), winning the Semifinal of the Romanian National Championship (2021), first place in the U1900 section of the Mid-America Open (2017), and a personal best FIDE rating of 2021.\n\nHe is appreciated for his structured approach, clear plans and command of practical endgames, especially rook endings. In his lessons he focuses on strategic principles, recognising key positions and independent thinking, so that students gain confidence in their own decisions and perform well in real games.\n\nOutside chess, Vlad enjoys classical music, table tennis and discovering the cultural and culinary diversity of the world, interests that reflect the curiosity, balance and depth he brings to everything he does.",
    image: "images/team/vlad.webp",
    avatar: "/images/team/avatars/vlad.webp",
    audiences: ["adulti"],
    formats: ["online"],
  },

  {
    name: "Cristiana Stanciu",
    title: "CO-FOUNDER & CHESS TRAINER",
    description: `Cristiana a obținut multiple clasări pe podium la Campionatele Naționale de juniori pe echipe, alături de coechipierele ei de la CSM Craiova, și numeroase premii la turneele locale, atingând un rating FIDE de 1650 și categoria I.

În urma studiilor sale, Cristiana a obținut certificatul pedagogic și a absolvit un Master în cadrul Royal College of Art din Londra, o experiență care i-a consolidat sensibilitatea artistică și capacitatea de a construi povești vizuale memorabile.

Dar dincolo de realizările ei competiționale și academice, Cristiana are un talent secret: știe să scrie frumos despre orice și a compus numeroase poezii. De aceea, ea se ocupă de imaginea clubului de șah și de interacțiunea cu publicul, fiind persoana care dă glas emoțiilor, ideilor și visurilor care definesc comunitatea noastră. Este amabilă, optimistă, sociabilă și are acel farmec natural de a crea un mediu cald și primitor în jurul ei.
 Ca un pion care devine regină, Cristiana știe să se reinventeze și să creadă mereu în "mai bine".

Este pasionată de educație și dezvoltare personală, iar șahul este pentru ea un instrument excelent prin care copiii își pot dezvolta gândirea, răbdarea și încrederea în sine. Cristiana știe cum să facă lucrurile complexe din șah să pară simple și distractive, iar acest dar se reflectă în entuziasmul și progresul copiilor care învață alături de ea – într-un mediu prietenos și creativ.`,
    descriptionEn: "Cristiana earned several podium places at the National Junior Team Championships with her teammates from CSM Craiova, along with many prizes at local tournaments, reaching a FIDE rating of 1650 and first category.\n\nShe holds a teaching certificate and a Master's degree from the Royal College of Art in London, an experience that strengthened her artistic sensibility and her ability to tell memorable visual stories.\n\nBeyond her competitive and academic achievements, Cristiana has a quiet talent: she writes beautifully about anything and has written many poems. That is why she looks after the club's image and its conversations with the public, giving voice to the emotions, ideas and hopes of our community. She is kind, optimistic and sociable, with a natural gift for creating a warm, welcoming atmosphere. Like a pawn that becomes a queen, Cristiana knows how to reinvent herself and always believes in \"better\".\n\nShe is passionate about education and personal development, and sees chess as an excellent way for children to develop their thinking, patience and self-confidence. Cristiana knows how to make complex chess ideas feel simple and fun, and this shows in the enthusiasm and progress of the children who learn with her, in a friendly and creative setting.",
    image: "images/team/cristiana.webp",
    avatar: "/images/team/avatars/cristiana-v2.webp",
    audiences: ["copii"],
    formats: ["fizic", "online"],
  },

  {
    name: "Mustafa Hamdan",
    title: "CHESS TRAINER",
    description: `Mustafa Hamdan este un instructor de șah pasionat, care vede fiecare partidă ca pe o lecție valoroasă de viață. El studiază atent fiecare mutare pentru a descoperi cum deciziile inspirate pot conduce la victorie, fiind influențat de partidele marilor maeștri, pe care le studiază zilnic. Mustafa este  ambițios, devotat și muncitor pentru a-și atinge obiectivele setate în performanța șahistă. Povestea lui a început ca student al cursurilor de grupă la The Square, la care participa activ si nu lipsea nicio ședință.
La clubul de șah, a fost captivat de comunitatea prietenoasă, care l-a încurajat să își depășească limitele. Juca șah de plăcere online, iar în doar câteva luni a observat o dezvoltare remarcabilă alături de instructorii The Square. În doar două luni a atins un rating de 1700 pe Chess.com și își propune să participe la turneele locale și naționale. Abordarea sa didactică se bazează pe creativitate, deschideri și tactică, fiind dedicat să ajute fiecare copil să înțeleagă profund conceptele și să sprijine progresul lor înspre performanță. El poate să predea fluent în limba română, engleză și arabă, iar toți elevii săi participă cu drag și perseverează.
`,
    descriptionEn: "Mustafa Hamdan is a passionate chess instructor who sees every game as a valuable lesson. He studies each move carefully to understand how good decisions lead to success, inspired by the games of the great masters, which he studies daily. Mustafa is ambitious, dedicated and hard-working in pursuing his chess goals. His story began as a student in the group courses at THE SQUARE, which he attended actively without missing a single session.\n\nAt the club he was won over by the friendly community, which encouraged him to push his limits. He used to play chess online for fun, and within a few months, working with THE SQUARE's instructors, he made remarkable progress: in just two months he reached a 1700 rating on Chess.com, and he plans to take part in local and national tournaments. His teaching focuses on creativity, openings and tactics, and he is dedicated to helping every child understand the concepts in depth and progress. He teaches fluently in Romanian, English and Arabic, and his students attend with pleasure and keep at it.",
    image: "images/team/mustafa.webp",
    avatar: "/images/team/avatars/mustafa.webp",
    audiences: ["copii", "adulti"],
    formats: ["online"],
  },
  // Title from the club; ratings from ratings.fide.com (Dec 2026). Longer bios to follow.
  {
    name: "NM Daniel Marțian",
    title: "CHESS TRAINER",
    description:
      "Maestru Național (NM). Rating FIDE la șah clasic: 2242.",
    descriptionEn: "National Master (NM). FIDE classical rating: 2242.",
    image: "images/team/daniel.webp",
    avatar: "/images/team/avatars/daniel.webp",
    audiences: ["copii", "adulti"],
    formats: ["fizic", "online"],
  },
  {
    name: "Cosmin Gulie",
    title: "CHESS TRAINER",
    description:
      "Rating FIDE la șah clasic: 1982.",
    descriptionEn: "FIDE classical rating: 1982.",
    image: "images/team/cosmin.webp",
    avatar: "/images/team/avatars/cosmin.webp",
    audiences: ["copii", "adulti"],
    formats: ["fizic", "online"],
  },
  {
    name: "Răzvan Tudoroiu",
    title: "CHESS TRAINER",
    description:
      "Rating FIDE la șah clasic: 2170.",
    descriptionEn: "FIDE classical rating: 2170.",
    image: "images/team/razvan.webp",
    avatar: "/images/team/avatars/razvan.webp",
    audiences: ["adulti"],
    formats: ["fizic", "online"],
  },
  // Booking form only until there is a bio for the Team section.
  {
    name: "Laurențiu Preda",
    title: "CHESS TRAINER",
    description: "",
    image: "/images/team/avatars/laurentiu.webp",
    avatar: "/images/team/avatars/laurentiu.webp",
    audiences: ["adulti"],
    formats: ["fizic", "online"],
    showInTeam: false,
  },
];
