import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useLanguage } from "../contexts/LanguageContext";
import { localizePath } from "../seo/paths";

export default function NotFoundPage() {
  const { language } = useLanguage();
  const ro = language === "ro";

  return (
    <div className="min-h-screen bg-[#001a00] flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-24">
        <div className="text-center max-w-xl">
          <p className="text-[#a6b6e0] font-archivo text-lg mb-2">404</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#badad5] font-archivo mb-4">
            {ro ? "Pagina nu a fost găsită" : "Page not found"}
          </h1>
          <p className="text-[#badad5]/80 mb-8">
            {ro
              ? "Adresa nu există sau a fost mutată. Poate te interesează cursurile noastre de șah sau blogul."
              : "This address doesn't exist or has moved. You might be looking for our chess classes or the blog."}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to={localizePath("/", language)}
              className="px-6 py-3 rounded-full bg-[#badad5] text-[#001a00] font-semibold hover:bg-white transition-colors"
            >
              {ro ? "Prima pagină" : "Home"}
            </Link>
            <Link
              to={localizePath("/blog", language)}
              className="px-6 py-3 rounded-full border border-[#badad5] text-[#badad5] font-semibold hover:bg-[#badad5]/10 transition-colors"
            >
              Blog
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
