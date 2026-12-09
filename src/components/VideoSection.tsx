import { useState } from "react";
import { Play } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const CLUB_VIDEO = {
  id: "U2gGtYwXNZ4",
  thumbnail: "/images/club/video-campionat-echipe.webp",
  watchUrl: "https://www.youtube.com/watch?v=U2gGtYwXNZ4",
};

/**
 * Club video, loaded only when the visitor presses play ("facade"):
 * - no YouTube scripts or cookies until then (GDPR, and a faster page);
 * - the thumbnail is self-hosted, so YouTube isn't contacted on page load;
 * - youtube-nocookie.com is used for the player itself.
 */
export default function VideoSection() {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(false);

  return (
    <section
      id="video"
      className="py-16 sm:py-20 px-4 border-[#233d36] border-t-[1px] font-archivo"
    >
      <div className="max-w-5xl mx-auto text-center">
        <span className="block text-[#badad5] text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold mb-3">
          {t("video.eyebrow")}
        </span>
        <h2 className="text-[#a6b6e0] text-2xl sm:text-4xl font-medium tracking-[0.05em] leading-[125%] mb-4">
          {t("video.title")}
        </h2>
        <p className="text-[#a6b6e0] text-sm sm:text-base tracking-[0.05em] leading-relaxed max-w-3xl mx-auto mb-8 sm:mb-10">
          {t("video.description")}
        </p>

        <div className="relative w-full aspect-video rounded-[20px] overflow-hidden shadow-[-10px_11px_35px_rgba(0,0,0,0.25)] bg-black">
          {playing ? (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${CLUB_VIDEO.id}?autoplay=1&rel=0`}
              title={t("video.title")}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={t("video.play")}
              className="group absolute inset-0 w-full h-full"
            >
              <img
                src={CLUB_VIDEO.thumbnail}
                alt={t("video.thumbnailAlt")}
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#badad5] text-[#001a00] shadow-xl transition-transform group-hover:scale-110">
                <Play className="w-7 h-7 sm:w-9 sm:h-9 ml-1" fill="currentColor" />
              </span>
            </button>
          )}
        </div>

        <p className="mt-4 text-xs text-[#a6b6e0]/70">
          {t("video.consentNote")}{" "}
          <a
            href={CLUB_VIDEO.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[#badad5]"
          >
            {t("video.watchOnYoutube")}
          </a>
        </p>
      </div>
    </section>
  );
}
