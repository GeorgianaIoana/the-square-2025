import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BookingFlow from "../components/BookingFlow";
import { useLanguage } from "../contexts/LanguageContext";
import { localizePath } from "../seo/paths";

/**
 * Stand-alone booking form at /programare (shareable link, e.g. Instagram bio).
 * No floating WhatsApp button here: it covered the coach grid on phones.
 */
export default function BookingPage() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#001a00] flex flex-col">
      <Header />
      <main className="flex-1 px-4 pt-24 sm:pt-32 pb-16 sm:pb-24">
        <h1 className="font-archivo tracking-[0.1em] text-2xl sm:text-3xl font-bold text-center text-[#a6b6e0] mb-8 sm:mb-12">
          {t("nav.schedule")}
        </h1>
        <div className="mx-auto w-full max-w-xl bg-[#B8C5E6] rounded-xl shadow-xl px-5 py-6 sm:px-10 sm:py-10">
          <BookingFlow doneLabel={t("booking.backToSite")} onDone={() => navigate(localizePath("/", language))} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
