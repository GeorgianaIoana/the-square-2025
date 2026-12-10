import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { teamMembersData } from "../data/team";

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
  const { t, language } = useLanguage();
  const teamMembers = teamMembersData.filter((m) => m.showInTeam !== false);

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
  const bio = language === "en" ? currentMember.descriptionEn ?? currentMember.description : currentMember.description;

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
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
            </div>
            <div className="order-2 lg:order-last w-full lg:w-1/2 max-w-3xl mx-auto px-4 lg:pl-20 lg:pr-12 text-center lg:text-left flex flex-col items-center lg:items-start justify-center">
              <h2 className="text-2xl sm:text-[40px] font-bold mb-2 text-[#a6b6e0] tracking-[0.1em] font-archivo text-center lg:text-left">
                {currentMember.name}
              </h2>
              <p className="text-xs sm:text-[15px] sm:py-[10px] font-bold uppercase tracking-wider text-[#a6b6e0] mb-4 font-archivo tracking-[0.1em] text-center lg:text-left">
                {language === "en" ? currentMember.titleEn ?? currentMember.title : currentMember.title}
              </p>
              <div className="text-[#a6b6e0] mb-4 leading-relaxed text-sm sm:text-base font-archivo tracking-[0.1em] text-center lg:text-left">
                {expandedDescriptions[currentMember.name]
                  ? bio
                  : bio.slice(0, 650) + (bio.length > 650 ? "..." : "")}
              </div>
              {bio.length > 650 && (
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
              aria-label={language === "ro" ? "Antrenorul anterior" : "Previous coach"}
              disabled={currentSlide === 0}
              className="swiper-button-prev text-[#a6b6e0] hover:text-[#badad5] transition disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>
            <button
              onClick={goNext}
              aria-label={language === "ro" ? "Antrenorul următor" : "Next coach"}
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
