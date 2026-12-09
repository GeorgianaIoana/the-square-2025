import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

/**
 * Phones only (hidden from md up): a round button, bottom right, that appears after the
 * visitor has scrolled and takes them back to the top. Hidden while the phone menu is
 * open (index.css, .mobile-menu-open). WhatsApp sits bottom left, so they never overlap.
 */
export default function BackToTopButton() {
  const { language } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const label = language === "en" ? "Back to top" : "Înapoi sus";

  return (
    <button
      type="button"
      id="back-to-top"
      onClick={toTop}
      aria-label={label}
      title={label}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`md:hidden fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#badad5] text-[#001a00] ring-1 ring-white/50 shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-[opacity,transform,background-color] duration-200 ease-out active:scale-90 active:bg-[#9fc4be] touch-manipulation ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <ArrowUp className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
    </button>
  );
}
