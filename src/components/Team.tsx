import { useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const teamMembersData = [
  {
    name: "GM Levente Vajda",
    title: "Mentor pentru Performanță",
    description: `Mare Maestru Internațional cu un palmares de excepție, Levente Vajda este multiplu campion național și internațional, remarcându-se la cel mai înalt nivel prin titlul de Campion Mondial (U16) și prin reprezentarea României la nu mai puțin de șapte Olimpiade de Șah. Aceste distincții sunt dovada unei înțelegeri profunde a jocului, o experiență vastă pe care acum o pune cu generozitate la dispoziția tinerilor șahiști de performanță.

Levente este un mentor care crede cu tărie în potențialul noii generații, lucrând cu o seriozitate rară pentru a îmbina rigoarea marilor competiții cu dorința sinceră de a vedea în ochii elevilor săi aceeași sclipire a succesului pe care el a trăit-o pe podiumurile lumii. Alegând să studieze cu el, copiii nu primesc doar lecții de șah, ci preiau disciplina și viziunea unui campion autentic, dedicat trup și suflet formării viitoarei elite.`,
    image: "images/gallery/Vajda.png",
  },
  {
    name: "FM Călin Gheorghiu",
    title: "CHESS TRAINER",
    description: `Maestru FIDE încă de la vârsta de 16 ani, Călin a atins un vârf de 2384 Elo fide în clasamentul internațional și 2757 Elo pe platforma chess.com. Palmaresul său include multiple titluri de campion național, participarea la Campionatul Mondial de Juniori din India și participarea la Campionatul European din Muntenegru, reprezentând cu mândrie România.
 Încă din copilărie, Călin a fost dedicat șahului și matematicii, domenii în care a excelat datorită conștiinciozității, inteligenței și creativității sale deosebite. A absolvit Facultatea de Matematică în Scoția la Universitatea Edinburgh, apoi a urmat master-ul în domeniul programării la Iași, pregătindu-se în prezent pentru a-și susține doctoratul. În paralel cu activitatea sa din domeniul IT, Călin are peste 5 ani de experiență ca instructor de șah, timp în care a format jucători cu rezultate remarcabile. Ceea ce îl diferențiază este stilul său interactiv și captivant de predare, influențat de pasiunea lui pentru stand-up comedy. Lecțiile cu el sunt atât instructive, cât și pline de energie și umor, creând un mediu de învățare prietenos, în care progresul devine o plăcere. Călin se bucură să contribuie la fericirea oamenilor: fie că progresează rapid la șah sau că râd la glumele sale, ca apoi să se retragă în liniște și să analizeze strategic cum ar fi putut face și mai bine ceea ce știe.
Ești la început de drum sau un jucător avansat în căutare de un antrenor serios? alături de Călin vei descoperi șahul dintr-o perspectivă nouă – serioasă în competiție, dar relaxată în abordare.`,
    image: "images/team/calin.jpg",
  },
  {
    name: "WNM Georgiana Stanciu",
    title: "CO-FOUNDER & CHESS TRAINER",
    description: `Cele mai importante rezultate internaționale ale ei sunt:  locul 8 la Campionatul Mondial de șah clasic din Rusia 2016, locul 4 la Mondialele școlare din Thailanda 2015 și locul 9 la Campionatul European de șah clasic în Muntenegru 2009. Elo-ul ei fide de vârf a fost 2054, la vârsta de 16 ani, iar titlul său în prezent este de WNM (maestră națională). Are 8 ani experiență de predarea șahului, iar din 2024 lucrează, de asemenea, ca Web Developer și UX/UI Designer. Georgiana a început șahul la vârsta de 6 ani, la clubul copiilor, unde sora ei participa adesea, alături de un antrenor foarte implicat în performanța copiilor. La doar 7 ani, devine campioană națională, iar copilaria ei își schimbă direcția într-o călătorie interesantă la campionatele europene și mondiale, plină de amintiri frumoase din țările străine, alături de colegi care reprezentau Romania. Șahul face parte din identitatea ei, căci a crescut pe cele 64 de pătrățele și îi este profund recunoscătoare acestui sport, care i-a șlefuit personalitatea. Astfel, la inițiativa Cristianei, dorește să îmbrățișeze Bucureștiul cu pasiunea ei și să ofere o platformă de instruire profesionistă pentru jucătorii de șah, la fel cum a beneficiat și ea ca junioară. A ocupat în fiecare an un loc pe podiumul național la șah clasic și rapid individual, însă locul 1 a fost obținut la categoriile fete sub 8 (2006, CN Predeal), fete sub 12 (2011, CN Voineasa), fete sub 18 ani (2016, CN Călimănești) și fete sub 20 ani (2018, CN Călimănești). 
 `,
    image: "images/team/georgiana.jpg",
  },

  {
    name: "Vlad Ghiță",
    title: "CHESS TRAINER",
    description: `Cu o experiență de peste 17 ani în șahul de performanță, Vlad Ghiță a disputat peste 800 de partide în turnee internaționale. Este Instructor Național FIDE din 2022 și Arbitru Național din 2025, statut care reflectă atât angajamentul său față de șah, cât și dorința de a contribui activ la formarea altor jucători.
De-a lungul carierei, a obținut rezultate deosebite, printre care se numără: câștigarea premiului U2000 la Campionatul Național de Amatori al României (2025), victoria în Semifinala Campionatului Național al României (2021), locul I la categoria U1900 în cadrul turneului Mid-America Open (2017), precum și atingerea celui mai înalt rating FIDE personal, 2021.
Este apreciat pentru abordarea sa structurată, formularea de planuri clare și stăpânirea finalurilor practice – în special cele de turnuri. În cadrul lecțiilor, pune accent pe înțelegerea principiilor strategice, recunoașterea pozițiilor-cheie și dezvoltarea gândirii autonome, astfel încât elevii să capete încredere în propriile decizii și să performeze în condiții reale de joc.
În afara șahului, Vlad este pasionat de muzica clasică, tenisul de masă și descoperirea diversității culturale și gastronomice din întreaga lume – pasiuni care reflectă curiozitatea, echilibrul și profunzimea cu care abordează tot ceea ce face.`,
    image: "images/team/vlad.jpg",
  },

  {
    name: "Cristiana Stanciu",
    title: "CO-FOUNDER & CHESS TRAINER",
    description: `Cristiana a obținut multiple clasări pe podium la Campionatele Naționale de juniori pe echipe, alături de coechipierele ei de la CSM Craiova, și numeroase premii la turneele locale, atingând un rating FIDE de 1650 și categoria I.

În urma studiilor sale, Cristiana a obținut certificatul pedagogic și a absolvit un Master în cadrul Royal College of Art din Londra, o experiență care i-a consolidat sensibilitatea artistică și capacitatea de a construi povești vizuale memorabile.

Dar dincolo de realizările ei competiționale și academice, Cristiana are un talent secret: știe să scrie frumos despre orice și a compus numeroase poezii. De aceea, ea se ocupă de imaginea clubului de șah și de interacțiunea cu publicul, fiind persoana care dă glas emoțiilor, ideilor și visurilor care definesc comunitatea noastră. Este amabilă, optimistă, sociabilă și are acel farmec natural de a crea un mediu cald și primitor în jurul ei.
 Ca un pion care devine regină, Cristiana știe să se reinventeze și să creadă mereu în "mai bine".

Este pasionată de educație și dezvoltare personală, iar șahul este pentru ea un instrument excelent prin care copiii își pot dezvolta gândirea, răbdarea și încrederea în sine. Cristiana știe cum să facă lucrurile complexe din șah să pară simple și distractive, iar acest dar se reflectă în entuziasmul și progresul copiilor care învață alături de ea – într-un mediu prietenos și creativ.`,
    image: "images/team/cris-chess.jpg",
  },

  {
    name: "Mustafa Hamdan",
    title: "CHESS TRAINER",
    description: `Mustafa Hamdan este un instructor de șah pasionat, care vede fiecare partidă ca pe o lecție valoroasă de viață. El studiază atent fiecare mutare pentru a descoperi cum deciziile inspirate pot conduce la victorie, fiind influențat de partidele marilor maeștri, pe care le studiază zilnic. Mustafa este  ambițios, devotat și muncitor pentru a-și atinge obiectivele setate în performanța șahistă. Povestea lui a început ca student al cursurilor de grupă la The Square, la care participa activ si nu lipsea nicio ședință.
La clubul de șah, a fost captivat de comunitatea prietenoasă, care l-a încurajat să își depășească limitele. Juca șah de plăcere online, iar în doar câteva luni a observat o dezvoltare remarcabilă alături de instructorii The Square. În doar două luni a atins un rating de 1700 pe Chess.com și își propune să participe la turneele locale și naționale. Abordarea sa didactică se bazează pe creativitate, deschideri și tactică, fiind dedicat să ajute fiecare copil să înțeleagă profund conceptele și să sprijine progresul lor înspre performanță. El poate să predea fluent în limba română, engleză și arabă, iar toți elevii săi participă cu drag și perseverează.
`,
    image: "images/team/mustafa.jpg",
  },
];

interface TeamProps {
  currentSlide: number;
  setCurrentSlide: (idx: number) => void;
  expandedDescriptions: Record<string, boolean>;
  toggleDescription: (name: string) => void;
}

const Team = ({
  currentSlide,
  setCurrentSlide,
  expandedDescriptions,
  toggleDescription,
}: TeamProps) => {
  const { t } = useLanguage();
  const teamMembers = teamMembersData;

  useEffect(() => {
    teamMembers.forEach((member) => {
      const img = new Image();
      img.src = `/${member.image}`;
    });
  }, [teamMembers]);

  const goPrev = () => {
    setCurrentSlide(currentSlide - 1 >= 0 ? currentSlide - 1 : 0);
  };

  const goNext = () => {
    setCurrentSlide(
      currentSlide + 1 < teamMembers.length
        ? currentSlide + 1
        : teamMembers.length - 1
    );
  };

  const currentMember = teamMembers[currentSlide];

  return (
    <section
      className="py-28 sm:py-20 border-[#233d36] border-t-[1px] font-archivo bg-[#001a00]"
      id="team"
    >
      <div className="px-4 sm:px-0 sm:container sm:mx-auto">
        <div className="relative">
          <div className="flex flex-col lg:flex-row items-center gap-10 text-center lg:text-left">
            <div className="order-1 lg:order-first w-full lg:w-1/2 flex justify-center lg:justify-start">
              <div
                className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[495px] rounded-[20px] overflow-hidden shadow-[-10px_11px_35px_rgba(0,0,0,0.25)]"
                style={{ aspectRatio: "4 / 4.4" }}
              >
                {teamMembers.map((member, index) => (
                  <img
                    key={member.image}
                    src={`/${member.image}`}
                    alt={member.name}
                    className={`absolute inset-0 w-full h-full object-cover scale-90 transition-opacity duration-700 ease-in-out ${
                      currentSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"
                    }`}
                    loading="eager"
                    decoding="async"
                    fetchPriority={index === 0 ? "high" : "auto"}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#001a00]/50 to-[#858585]/0 pointer-events-none z-20" />
              </div>
            </div>
            <div className="order-2 lg:order-last w-full lg:w-1/2 max-w-3xl mx-auto px-4 lg:pl-20 lg:pr-12 text-center lg:text-left flex flex-col items-center lg:items-start justify-center">
              <h2 className="text-2xl sm:text-[40px] font-bold mb-2 text-[#a6b6e0] tracking-[0.1em] font-archivo text-center lg:text-left">
                {currentMember.name}
              </h2>
              <p className="text-xs sm:text-[15px] sm:py-[10px] font-bold uppercase tracking-wider text-[#a6b6e0] mb-4 font-archivo tracking-[0.1em] text-center lg:text-left">
                {currentMember.title}
              </p>
              <div className="text-[#a6b6e0] mb-4 leading-relaxed text-sm sm:text-base font-archivo tracking-[0.1em] text-center lg:text-left">
                {expandedDescriptions[currentMember.name]
                  ? currentMember.description
                  : currentMember.description.slice(0, 650) +
                    (currentMember.description.length > 650 ? "..." : "")}
              </div>
              {currentMember.description.length > 650 && (
                <div className="flex justify-center lg:justify-start pb-5 sm:pb-0">
                  <button
                    onClick={() => toggleDescription(currentMember.name)}
                    className="mt-2 sm:mt-[10px] text-center bg-gradient-to-r from-[#badad5] to-[#a6b6e0] text-[#233d36] px-6 sm:px-8 py-3 rounded-xl font-bold text-sm sm:text-base tracking-wide transition-all duration-300 hover:shadow-xl hover:scale-105 shadow-lg"
                  >
                    {expandedDescriptions[currentMember.name]
                      ? t('team.back')
                      : t('team.readMore')}
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-center gap-6 mt-8 lg:mt-0 lg:absolute lg:bottom-[-30px] lg:left-1/2 lg:-translate-x-1/2 z-10">
            <button
              onClick={goPrev}
              disabled={currentSlide === 0}
              className="swiper-button-prev text-[#a6b6e0] hover:text-[#badad5] transition disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>
            <button
              onClick={goNext}
              disabled={currentSlide === teamMembers.length - 1}
              className="swiper-button-next text-[#a6b6e0] hover:text-[#badad5] transition disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
