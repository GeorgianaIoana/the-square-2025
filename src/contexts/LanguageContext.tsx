import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { isBilingualPath } from '../seo/paths';

type Language = 'ro' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// The provider and its hook live together on purpose.
// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
  /** Used for server-side prerendering, where window/localStorage don't exist. */
  initialLanguage?: Language;
}

const isLanguage = (v: unknown): v is Language => v === 'en' || v === 'ro';

/**
 * An /en path wins. A page that exists in both languages is Romanian at its Romanian URL
 * (the URL decides, so /sponsorizare never shows English text). Elsewhere: ?lang=en|ro,
 * then the saved choice, then Romanian.
 */
const detectLanguage = (): Language => {
  if (typeof window === 'undefined') return 'ro';
  try {
    const path = window.location.pathname;
    if (path === '/en' || path.startsWith('/en/')) return 'en';
    if (isBilingualPath(path.replace(/\/+$/, '') || '/')) return 'ro';
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (isLanguage(fromUrl)) return fromUrl;
    const saved = window.localStorage.getItem('language');
    if (isLanguage(saved)) return saved;
  } catch {
    // localStorage can throw (private mode, blocked storage)
  }
  return 'ro';
};

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children, initialLanguage }) => {
  const [language, setLanguageState] = useState<Language>(() => initialLanguage ?? detectLanguage());

  useEffect(() => {
    try {
      window.localStorage.setItem('language', language);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const translations: Record<Language, Record<string, string>> = {
    ro: {
      // Navigation
      'nav.about': 'Despre noi',
      'nav.team': 'Echipa',
      'nav.team.desc': 'Antrenorii noștri profesioniști',
      'nav.services': 'Cursuri de șah',
      'nav.gallery': 'Galerie',
      'nav.gallery.desc': 'Momente din activitățile noastre',
      'nav.testimonials': 'Testimoniale',
      'nav.testimonials.desc': 'Ce spun elevii și părinții',
      'nav.blog': 'Blog',
      'nav.contact': 'Contact',
      'nav.enroll': 'Înscrie-te la primul tău curs!',
      'nav.tournament': 'Concurs',
      'nav.sponsorship': 'Sponsorizare',
      'nav.schedule': 'Programează-te',
      
      // Banner
      'banner.eyebrow': 'Cursuri și evenimente de șah pentru copii și adulți',
      'banner.cta': 'Vreau să programez cursul de șah',
      'booking.stepOf': 'Pasul {n} din {total}',
      'booking.inPersonHint': 'La club, pe Str. Corbeni 34',
      'booking.onlineHint': 'Pe Google Meet, de oriunde',
      'booking.individualHint': 'Lecții unu la unu',
      'booking.kidsHint': 'Grupe și lecții pe vârste',
      'booking.adultsHint': 'De la începători la avansați',
      'booking.q3Hint': 'Vă arătăm antrenorii disponibili pentru alegerile dvs.',
      'booking.qSchedule': 'Când v-ar fi cel mai convenabil?',
      'booking.scheduleHint': 'Alegeți una sau mai multe zile și intervale.',
      'booking.days': 'Zile',
      'booking.hours': 'Interval orar',
      'booking.continue': 'Continuă',
      'booking.day.mon': 'Luni', 'booking.day.tue': 'Marți', 'booking.day.wed': 'Miercuri', 'booking.day.thu': 'Joi', 'booking.day.fri': 'Vineri', 'booking.day.sat': 'Sâmbătă', 'booking.day.sun': 'Duminică',
      'booking.dayShort.mon': 'Lu', 'booking.dayShort.tue': 'Ma', 'booking.dayShort.wed': 'Mi', 'booking.dayShort.thu': 'Jo', 'booking.dayShort.fri': 'Vi', 'booking.dayShort.sat': 'Sâ', 'booking.dayShort.sun': 'Du',
      'booking.recap.format': 'Participare',
      'booking.recap.kind': 'Tip curs',
      'booking.recap.audience': 'Pentru',
      'booking.recap.coach': 'Antrenor',
      'booking.recap.days': 'Zile',
      'booking.recap.hours': 'Interval',
      'booking.q1': 'Cum doriți să participați la cursuri?',
      'booking.inPerson': 'Fizic',
      'booking.online': 'Online',
      'booking.q2': 'Doriți să participați la grupe sau individual?',
      'booking.group': 'Grupă',
      'booking.groupHint': 'În jur de 4–6 participanți',
      'booking.individual': 'Individual',
      'booking.qAudience': 'Doriți cursuri pentru copii sau pentru adulți?',
      'booking.kids': 'Copii',
      'booking.adults': 'Adulți',
      'booking.q3': 'Aveți vreo preferință de profesor?',
      'booking.noPreference': 'Nu am o preferință',
      'booking.q4': 'Cum vă putem contacta?',
      'booking.name': 'Cum vă numiți?',
      'booking.email': 'Adresa de e-mail',
      'booking.phone': 'Numărul de telefon',
      'booking.consent': 'Am citit',
      'booking.privacy': 'Politica de confidențialitate',
      'booking.submit': 'Trimite',
      'booking.sending': 'Se trimite...',
      'booking.error': 'Nu am putut trimite. Încercați din nou sau scrieți-ne pe WhatsApp la 0742 898 793.',
      'booking.thanks': 'Mulțumim frumos pentru informații, vom reveni în curând.',
      'booking.back': 'Înapoi',
      'booking.close': 'Închide',
      'booking.backToSite': 'Înapoi la site',
      'video.eyebrow': 'Video',
      'video.title': 'Cum a fost la Campionatul Național de Șah pe Echipe',
      'video.play': 'Pornește videoclipul: Cum a fost la Campionatul Național de Șah pe Echipe',
      'video.thumbnailAlt': 'Jucătoare ACS THE SQUARE mutând o piesă la Campionatul Național de Șah pe Echipe',
      'video.consentNote': 'Videoclipul se încarcă de pe YouTube doar când apeși Play.',
      'video.watchOnYoutube': 'Vezi pe YouTube',
      'banner.title1': 'Antrenează-te cu profesioniști',
      'banner.subtitle1': 'Șahul este viața în miniatură. - Garry Kasparov',
      'banner.title2': 'Depășește-ți limitele',
      'banner.subtitle2': 'Setăm împreună obiectivele tale și le îndeplinim!',
      'banner.title3': 'Mutările inspirate încep la clubul THE SQUARE',
      
      // About Section
      'about.title': 'Despre',
      'about.subtitle': 'THE SQUARE',
      'about.description': 'Clubul de Șah THE SQUARE este spațiul în care pasiunea pentru șah capătă formă, indiferent de vârstă sau nivel de experiență. Fondat din dorința de a promova gândirea strategică, disciplina și spiritul de comunitate, clubul nostru a devenit un punct de întâlnire pentru toți cei care vor să se dezvolte prin șah. Suntem o echipă de antrenori dedicați, convinși de puterea șahului de a educa, motiva și aduce oamenii împreună. Organizăm cursuri pentru copii și adulți, competiții, pregătiri pentru turnee și evenimente interactive care încurajează învățarea și socializarea. Te ajutăm să îți setezi obiective și să le împlinești într-un spațiu primitor și prietenos.',
      'about.whyChess.title': 'De ce este șahul sportul minții?',
      'about.whyChess.point1': '■ Concentrare și prezență. Fiecare partidă de șah este o oportunitate de a cultiva răbdarea.',
      'about.whyChess.point2': '■ Gândire strategică. Îți dezvolți capacitatea de a anticipa mutări și a lua decizii atât pe tabla de șah, cât și în viață.',
      'about.whyChess.point3': '■ Evoluezi continuu, în ritmul tău. La THE SQUARE ne ghidează bucuria. Apreciem fiecare pas către progres. Crești cu răbdare, poți să te bucuri de proces și să îți cultivi încrederea în forțele proprii.',
      'about.whyChess.point4': '■ Faci parte dintr-o comunitate prietenoasă, cu valori comune. La THE SQUARE, jucători începători și avansați se întâlnesc, se provoacă, se susțin. Fie că vii pentru socializare, învățare sau competiție, lumea THE SQUARE îți este deschisă.',
      'mission.title': 'MISIUNEA NOASTRĂ',
      'mission.description': 'Într-o lume tot mai digitală, care se mișcă în pas alert, THE SQUARE dorește să ofere prin șah un context în care timpul încetinește pentru câteva momente, un loc în care răbdarea și strategia se cultivă mutare cu mutare, alături de antrenori dedicați.',
      'mission.chooseEducation': 'Alege educația!',
      'mission.education.title': 'EDUCAȚIE',
      'mission.education.description': 'La THE SQUARE, fiecare lecție începe cu teorie solidă: 30-50 de minute dedicate deschiderilor, unde cursanții învață să construiască planuri clare și capătă încredere în jocul de mijloc. Urmează exerciții tactice sau finaluri explicate pas cu pas, care dezvoltă gândirea logică și calculul matematic. Apoi, în cele 30 de minute de practică, aplică noțiunile învățate în partide reale, antrenându-și concentrarea și inteligența emoțională.',
      'mission.integrity.title': 'INTEGRITATE',
      'mission.integrity.description': 'Integritatea este fundamentul fiecărei decizii pe tabla de șah și în viață. Într-un mediu în care onestitatea, respectul pentru reguli și fair-play-ul sunt valori de bază. A câștiga cu demnitate și a pierde cu grație sunt lecții esențiale care se deprind din practica fiecarei partide de șah.',
      'mission.community.title': 'COMUNITATE',
      'mission.community.description': 'Comunitatea THE SQUARE reunește pasionații de șah în evenimente unde jocul, socializarea și momentele plăcute sunt adesea însoțite de ceai. Suntem deschiși să primim voluntari pasionați, dornici să contribuie la inițiative caritabile sau să susțină workshop-uri educative. Astfel, prin educație strategică, contribuim împreună la o lume mai bună.',
      
      // Team Section
      'team.title': 'Echipa noastră',
      'team.readMore': 'Citește mai mult',
      'team.back': 'Înapoi',
      
      // Services Section
      'services.title': 'Abonamente și servicii',
      'services.more': 'Mai mult',
      'services.enroll': 'Înscrie-te acum!',
      'services.adults.title': 'Grupă adulți',
      'services.adults.price': '380 lei/lună',
      'services.adults.feature1': '4 sesiuni lunare cu instructor',
      'services.adults.feature2': '6 ore de curs',
      'services.adults.feature3': 'disponibil fizic și online',
      'services.adults.feature4': 'coach online pentru întrebări 24/7',
      'services.adults.freeSession': 'prima ședință este cadoul nostru pentru tine',
      'services.kids.title': 'Grupă copii',
      'services.kids.price': '260 lei/lună',
      'services.kids.feature1': '4 sesiuni lunare cu instructor',
      'services.kids.feature2': '4 ore de curs',
      'services.kids.feature3': 'teme și verificare exerciții',
      'services.kids.feature4': 'activități distractive pentru copii',
      'services.kids.freeSession': 'prima ședință este cadoul nostru pentru tine',
      'services.kids.siblingDiscount': '20% reducere pentru frați',
      'services.tournament.title': 'Concurs de șah',
      'services.tournament.price': '60 lei / participare',
      'services.tournament.feature1': '5 runde de sah rapid (15+10sec/mutare)',
      'services.tournament.feature2': 'prezența unui arbitru fide',
      'services.tournament.feature3': 'șahuri și ceasuri profesioniste',
      'services.tournament.feature4': 'premii pentru primii 3 clasați',
      'services.camp.title': 'Tabără de șah',
      'services.camp.price': 'de la 1380 lei / sesiune',
      'services.camp.feature1': '10 ore intensive de șah',
      'services.camp.feature2': 'Activități recreative și distractive',
      'services.camp.feature3': 'Cazare și masă de vis',
      'services.camp.feature4': 'Concurs și premii',
      'services.camp.feature5': 'Petrecere',
      'services.individualKids.title': 'Curs individual copii',
      'services.individualKids.price': 'de la 120 lei / ședință',
      'services.individualKids.feature1': 'Atenție personalizată',
      'services.individualKids.feature2': 'Evoluție accelerată',
      'services.individualKids.feature3': 'Rezultate bune la competiții și școală',
      'services.individualKids.feature4': 'Disponibil fizic și online',
      'services.individualKids.siblingDiscount': '20% reducere pentru frați',
      'services.individualAdults.title': 'Curs individual adulți',
      'services.individualAdults.price': 'de la 150 lei / ședință',
      'services.individualAdults.feature1': 'Atenție personalizată',
      'services.individualAdults.feature2': 'Evoluție accelerată',
      'services.individualAdults.feature3': 'Atingerea obiectivelor setate inițial',
      'services.individualAdults.feature4': 'Disponibil fizic și online',
      
      // Gallery Section
      'gallery.title': 'Galerie',
      
      // Testimonials Section
      'testimonials.title': 'Experiența cursanților noștri',
      'testimonials.subtitle': 'Ce spun cursanții noștri',
      
      // Contact Section
      'contact.title': 'Contactează-ne',
      'contact.subtitle': 'Așteptăm mesajul tău!',
      'contact.formTitle': 'Formular de Contact',
      'contact.name': 'Numele tău',
      'contact.phone': 'Număr de telefon',
      'contact.email': 'Email',
      'contact.message': 'Mesaj',
      'contact.submit': 'Trimite',
      'contact.submitting': 'Se trimite...',
      'contact.success': '✅ Mulțumim! Mesajul a fost trimis cu succes.',
      'contact.error': '❌ A apărut o problemă de rețea. Încearcă din nou.',
      'contact.consent': 'Am luat la cunoștință',
      'contact.consentLink': 'Politica de Confidențialitate',
      'contact.consentRequired': 'Te rugăm să confirmi că ai luat la cunoștință Politica de Confidențialitate.',
      
      // Footer
      'footer.copyright': '© {year} THE SQUARE. Developed by THE SQUARE.',
      'footer.privacy': 'Politica de Confidențialitate',
      'footer.terms': 'Termeni și Condiții',
      'footer.cookies': 'Politica Cookie',
      'footer.sponsorship': 'Sponsorizare',
      
      // Blog
      'blog.readArticle': 'Citește articolul',
      'blog.readMore': 'Citește mai mult',
      'blog.backToBlog': 'Înapoi la toate articolele',
      'blog.backToBlogShort': 'Înapoi la blog',
      'blog.newsletter.title': 'Abonează-te la newsletter',
      'blog.newsletter.description': 'Primește cele mai recente articole, strategii și sfaturi despre șah direct în inbox-ul tău',
      'blog.newsletter.placeholder': 'Adresa ta de email',
      'blog.newsletter.subscribe': 'Abonează-te',
      'blog.newsletter.submitting': 'Se trimite...',
      'blog.newsletter.success': 'Ne bucurăm că îți plac articolele noastre. Așteptăm părerile tale despre ele. Mulțumim!',

      // Thank You Page
      'thankYou.title': 'Mulțumim pentru mesaj!',
      'thankYou.message': 'Mesajul tău a fost trimis cu succes. Echipa noastră îți va răspunde în cel mai scurt timp posibil.',
      'thankYou.contactDirectly': 'Contactează-ne direct',
      'thankYou.whatNext': 'Ce urmează?',
      'thankYou.whatNextDescription': 'Vom analiza mesajul tău și îți vom răspunde în maximum 24 de ore. Dacă ai întrebări urgente, nu ezita să ne contactezi direct.',
      'thankYou.backHome': 'Înapoi la pagina principală',
      'thankYou.sendAnother': 'Trimite alt mesaj',

      // Daily Puzzle
      'puzzle.title': 'Puzzle-ul tău zilnic',
      'puzzle.instruction': 'Este la mutare culoarea din dreptul tău. Mult succes!',
      'puzzle.wrongMove': 'Dacă răspunsul nu este corect, mutarea ta se va retrage.',
      'puzzle.correctMove': 'Dacă mutarea este corectă, exercițiul va continua cu mutarea adversarului.',
      'puzzle.success': 'Felicitări! Ești pe drumul cel bun! Tocmai ai obținut o lecție gratuită la cursul nostru online. Te rog să ne trimiți poza cu acest mesaj pe WhatsApp sau pe mail. Mult succes la antrenament!',
      'puzzle.sendWhatsApp': 'Trimite mesaj pe WhatsApp',

      // Footer Policy Links
      'footer.anpc': 'ANPC',
      'footer.sol': 'SOL / ODR',
      'footer.disputeResolution': 'Soluționarea alternativă a litigiilor',

      // Calendar
      'calendar.days.mon': 'Lun',
      'calendar.days.tue': 'Mar',
      'calendar.days.wed': 'Mie',
      'calendar.days.thu': 'Joi',
      'calendar.days.fri': 'Vin',
      'calendar.days.sat': 'Sâm',
      'calendar.days.sun': 'Dum',
      'calendar.months.january': 'Ianuarie',
      'calendar.months.february': 'Februarie',
      'calendar.months.march': 'Martie',
      'calendar.months.april': 'Aprilie',
      'calendar.months.may': 'Mai',
      'calendar.months.june': 'Iunie',
      'calendar.months.july': 'Iulie',
      'calendar.months.august': 'August',
      'calendar.months.september': 'Septembrie',
      'calendar.months.october': 'Octombrie',
      'calendar.months.november': 'Noiembrie',
      'calendar.months.december': 'Decembrie',
      'calendar.contactNote': 'Te rugăm să iei legătura cu noi pentru a stabili ora ședinței.',
      'calendar.events.individualKids': 'Lecții individuale pentru copii',
      'calendar.events.individualAdults': 'Lecții individuale pentru adulți',
      'calendar.events.adultsBeginner': 'Grupă adulți începători',
      'calendar.events.adultsOnline': 'Grupă adulți online (Google Meet)',
      'calendar.events.adultsGroup': 'Grupă adulți',
      'calendar.events.excellenceCenter': 'Centrul de excelență pentru copii cu Vajda Levente',
      'calendar.events.individualKidsVajda': 'Lecții individuale pentru copii cu Vajda Levente',
      'calendar.events.followSocial': 'Te invităm să urmărești evenimentele și competițiile noastre pe pagina de Instagram / Facebook',
      'calendar.scheduleFor': 'Programul pentru',
    },
    en: {
      // Navigation
      'nav.about': 'About Us',
      'nav.team': 'Our Team',
      'nav.team.desc': 'Our professional coaches',
      'nav.services': 'Chess Courses',
      'nav.gallery': 'Gallery',
      'nav.gallery.desc': 'Moments from our activities',
      'nav.testimonials': 'Testimonials',
      'nav.testimonials.desc': 'What students & parents say',
      'nav.blog': 'Blog',
      'nav.contact': 'Contact',
      'nav.enroll': 'Join Your First Course!',
      'nav.tournament': 'Tournament',
      'nav.sponsorship': 'Sponsorship',
      'nav.schedule': 'Book Now',

      // Banner
      'banner.eyebrow': 'Chess classes and events for kids and adults',
      'banner.cta': 'I want to book a chess class',
      'booking.stepOf': 'Step {n} of {total}',
      'booking.inPersonHint': 'At the club, Str. Corbeni 34',
      'booking.onlineHint': 'On Google Meet, from anywhere',
      'booking.individualHint': 'One-to-one lessons',
      'booking.kidsHint': 'Groups and lessons by age',
      'booking.adultsHint': 'From beginners to advanced',
      'booking.q3Hint': 'We show the coaches available for your choices.',
      'booking.qSchedule': 'When would suit you best?',
      'booking.scheduleHint': 'Choose one or more days and time ranges.',
      'booking.days': 'Days',
      'booking.hours': 'Time range',
      'booking.continue': 'Continue',
      'booking.day.mon': 'Monday', 'booking.day.tue': 'Tuesday', 'booking.day.wed': 'Wednesday', 'booking.day.thu': 'Thursday', 'booking.day.fri': 'Friday', 'booking.day.sat': 'Saturday', 'booking.day.sun': 'Sunday',
      'booking.dayShort.mon': 'Mo', 'booking.dayShort.tue': 'Tu', 'booking.dayShort.wed': 'We', 'booking.dayShort.thu': 'Th', 'booking.dayShort.fri': 'Fr', 'booking.dayShort.sat': 'Sa', 'booking.dayShort.sun': 'Su',
      'booking.recap.format': 'Format',
      'booking.recap.kind': 'Type',
      'booking.recap.audience': 'For',
      'booking.recap.coach': 'Coach',
      'booking.recap.days': 'Days',
      'booking.recap.hours': 'Time',
      'booking.q1': 'How would you like to attend?',
      'booking.inPerson': 'In person',
      'booking.online': 'Online',
      'booking.q2': 'Group classes or individual lessons?',
      'booking.group': 'Group',
      'booking.groupHint': 'Around 4–6 people',
      'booking.individual': 'Individual',
      'booking.qAudience': 'Are the classes for kids or for adults?',
      'booking.kids': 'Kids',
      'booking.adults': 'Adults',
      'booking.q3': 'Do you have a preferred coach?',
      'booking.noPreference': 'No preference',
      'booking.q4': 'How can we reach you?',
      'booking.name': 'Your name',
      'booking.email': 'Email address',
      'booking.phone': 'Phone number',
      'booking.consent': 'I have read the',
      'booking.privacy': 'Privacy Policy',
      'booking.submit': 'Send',
      'booking.sending': 'Sending...',
      'booking.error': 'We could not send your request. Please try again or message us on WhatsApp at +40 742 898 793.',
      'booking.thanks': 'Thank you for the information, we will get back to you soon.',
      'booking.back': 'Back',
      'booking.close': 'Close',
      'booking.backToSite': 'Back to the website',
      'video.eyebrow': 'Video',
      'video.title': 'How It Went at the National Team Chess Championship',
      'video.play': 'Play video: How It Went at the National Team Chess Championship',
      'video.thumbnailAlt': 'ACS THE SQUARE player making a move at the National Team Chess Championship',
      'video.consentNote': 'The video loads from YouTube only when you press play.',
      'video.watchOnYoutube': 'Watch on YouTube',
      'banner.title1': 'Train with Professional Coaches',
      'banner.subtitle1': 'Chess is life in miniature. — Garry Kasparov',
      'banner.title2': 'Exceed Your Limits',
      'banner.subtitle2': 'Together, we set your goals and help you achieve them!',
      'banner.title3': 'Great Moves Begin at THE SQUARE',

      // About Section
      'about.title': 'About',
      'about.subtitle': 'THE SQUARE',
      'about.description': 'THE SQUARE Chess Club is where passion for chess comes to life, regardless of age or skill level. Founded to promote strategic thinking, discipline, and community spirit, our club has become a gathering place for everyone who wants to grow through chess. We are a team of dedicated coaches who believe in the power of chess to educate, inspire, and connect people. We offer courses for children and adults, competitions, tournament preparation, and interactive events that foster learning and connection. We help you set goals and achieve them in a welcoming, supportive environment.',
      'about.whyChess.title': 'Why Is Chess the Sport of the Mind?',
      'about.whyChess.point1': '■ Focus and Presence. Every chess game is an opportunity to cultivate patience and mindfulness.',
      'about.whyChess.point2': '■ Strategic Thinking. You develop the ability to anticipate moves and make sound decisions—both on the board and in life.',
      'about.whyChess.point3': '■ Continuous Growth at Your Own Pace. At THE SQUARE, we are guided by joy. We celebrate every step forward. You grow patiently, enjoy the journey, and build confidence in your abilities.',
      'about.whyChess.point4': '■ A Friendly Community with Shared Values. At THE SQUARE, beginners and advanced players come together, challenge each other, and offer mutual support. Whether you seek connection, learning, or competition—our doors are open to you.',
      'mission.title': 'OUR MISSION',
      'mission.description': 'In an increasingly fast-paced digital world, THE SQUARE offers a space where time slows down—a place where patience and strategy are cultivated move by move, guided by dedicated coaches.',
      'mission.chooseEducation': 'Choose Education!',
      'mission.education.title': 'EDUCATION',
      'mission.education.description': 'At THE SQUARE, every lesson begins with solid theory: 30–50 minutes dedicated to openings, where students learn to build clear plans and gain confidence in the middlegame. This is followed by tactical exercises or endgames explained step by step, developing logical thinking and calculation skills. Then, in 30 minutes of practice, students apply what they have learned in real games, sharpening their focus and emotional intelligence.',
      'mission.integrity.title': 'INTEGRITY',
      'mission.integrity.description': 'Integrity is the foundation of every decision—on the chessboard and in life. We foster an environment where honesty, respect for the rules, and fair play are core values. Winning with dignity and losing with grace are essential lessons woven into every game.',
      'mission.community.title': 'COMMUNITY',
      'mission.community.description': 'THE SQUARE community brings chess enthusiasts together at events where play, connection, and meaningful moments are often shared over tea. We welcome passionate volunteers eager to contribute to charitable initiatives or support educational workshops. Through strategic education, we work together to build a better world.',

      // Team Section
      'team.title': 'Our Team',
      'team.readMore': 'Read More',
      'team.back': 'Back',

      // Services Section
      'services.title': 'Programs & Pricing',
      'services.more': 'Learn More',
      'services.enroll': 'Enroll Now!',
      'services.adults.title': 'Adult Group Classes',
      'services.adults.price': '380 RON/month',
      'services.adults.feature1': '4 sessions per month with an instructor',
      'services.adults.feature2': '6 hours of instruction',
      'services.adults.feature3': 'Available in-person and online',
      'services.adults.feature4': '24/7 online coach support',
      'services.adults.freeSession': 'the first session is our gift to you',
      'services.kids.title': 'Kids Group Classes',
      'services.kids.price': '260 RON/month',
      'services.kids.feature1': '4 sessions per month with an instructor',
      'services.kids.feature2': '4 hours of instruction',
      'services.kids.feature3': 'Homework and exercise review',
      'services.kids.feature4': 'Fun activities for children',
      'services.kids.freeSession': 'the first session is our gift to you',
      'services.kids.siblingDiscount': '20% discount for siblings',
      'services.tournament.title': 'Chess Tournament',
      'services.tournament.price': '60 RON / entry',
      'services.tournament.feature1': '5 rounds of rapid chess (15+10 sec/move)',
      'services.tournament.feature2': 'FIDE-certified arbiter present',
      'services.tournament.feature3': 'Professional chess sets and clocks',
      'services.tournament.feature4': 'Prizes for top 3 finishers',
      'services.camp.title': 'Chess Camp',
      'services.camp.price': 'from 1,380 RON / session',
      'services.camp.feature1': '10 intensive hours of chess training',
      'services.camp.feature2': 'Recreational and fun activities',
      'services.camp.feature3': 'Comfortable accommodation and meals',
      'services.camp.feature4': 'Tournament with prizes',
      'services.camp.feature5': 'Closing party',
      'services.individualKids.title': 'Private Lessons for Kids',
      'services.individualKids.price': 'from 120 RON / lesson',
      'services.individualKids.feature1': 'One-on-one attention',
      'services.individualKids.feature2': 'Accelerated progress',
      'services.individualKids.feature3': 'Improved performance in competitions and school',
      'services.individualKids.feature4': 'Available in-person and online',
      'services.individualKids.siblingDiscount': '20% discount for siblings',
      'services.individualAdults.title': 'Private Lessons for Adults',
      'services.individualAdults.price': 'from 150 RON / lesson',
      'services.individualAdults.feature1': 'One-on-one attention',
      'services.individualAdults.feature2': 'Accelerated progress',
      'services.individualAdults.feature3': 'Achieve your personal goals',
      'services.individualAdults.feature4': 'Available in-person and online',

      // Gallery Section
      'gallery.title': 'Gallery',

      // Testimonials Section
      'testimonials.title': 'What Our Students Say',
      'testimonials.subtitle': 'Hear from our community',

      // Contact Section
      'contact.title': 'Get in Touch',
      'contact.subtitle': 'We would love to hear from you!',
      'contact.formTitle': 'Contact Form',
      'contact.name': 'Your Name',
      'contact.phone': 'Phone Number',
      'contact.email': 'Email Address',
      'contact.message': 'Your Message',
      'contact.submit': 'Send Message',
      'contact.submitting': 'Sending...',
      'contact.success': '✅ Thank you! Your message has been sent successfully.',
      'contact.error': '❌ Something went wrong. Please try again.',
      'contact.consent': 'I have read and acknowledge the',
      'contact.consentLink': 'Privacy Policy',
      'contact.consentRequired': 'Please confirm that you have read the Privacy Policy.',

      // Footer
      'footer.copyright': '© {year} THE SQUARE. All rights reserved.',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms & Conditions',
      'footer.cookies': 'Cookie Policy',
      'footer.sponsorship': 'Sponsorship',

      // Blog
      'blog.readArticle': 'Read Article',
      'blog.readMore': 'Read more',
      'blog.backToBlog': 'Back to All Articles',
      'blog.backToBlogShort': 'Back to Blog',
      'blog.newsletter.title': 'Subscribe to Our Newsletter',
      'blog.newsletter.description': 'Get the latest articles, strategies, and chess tips delivered straight to your inbox',
      'blog.newsletter.placeholder': 'Enter your email',
      'blog.newsletter.subscribe': 'Subscribe',
      'blog.newsletter.submitting': 'Sending...',
      'blog.newsletter.success': 'Thank you for subscribing! We look forward to sharing our best content with you.',

      // Thank You Page
      'thankYou.title': 'Thank you for your message!',
      'thankYou.message': 'Your message has been sent successfully. Our team will respond to you as soon as possible.',
      'thankYou.contactDirectly': 'Contact us directly',
      'thankYou.whatNext': 'What happens next?',
      'thankYou.whatNextDescription': 'We will review your message and respond within 24 hours. If you have urgent questions, feel free to contact us directly.',
      'thankYou.backHome': 'Back to home page',
      'thankYou.sendAnother': 'Send another message',

      // Daily Puzzle
      'puzzle.title': 'Your Daily Puzzle',
      'puzzle.instruction': 'It is your turn to move. Good luck!',
      'puzzle.wrongMove': 'If the answer is incorrect, your move will be taken back.',
      'puzzle.correctMove': 'If the move is correct, the exercise will continue with the opponent\'s move.',
      'puzzle.success': 'Congratulations! You are on the right track! You have just earned a free lesson for our online course. Please send us a screenshot of this message on WhatsApp or email. Good luck with your training!',
      'puzzle.sendWhatsApp': 'Send message on WhatsApp',

      // Footer Policy Links
      'footer.anpc': 'ANPC',
      'footer.sol': 'SOL / ODR',
      'footer.disputeResolution': 'Alternative dispute resolution',

      // Calendar
      'calendar.days.mon': 'Mon',
      'calendar.days.tue': 'Tue',
      'calendar.days.wed': 'Wed',
      'calendar.days.thu': 'Thu',
      'calendar.days.fri': 'Fri',
      'calendar.days.sat': 'Sat',
      'calendar.days.sun': 'Sun',
      'calendar.months.january': 'January',
      'calendar.months.february': 'February',
      'calendar.months.march': 'March',
      'calendar.months.april': 'April',
      'calendar.months.may': 'May',
      'calendar.months.june': 'June',
      'calendar.months.july': 'July',
      'calendar.months.august': 'August',
      'calendar.months.september': 'September',
      'calendar.months.october': 'October',
      'calendar.months.november': 'November',
      'calendar.months.december': 'December',
      'calendar.contactNote': 'Please contact us to schedule your session.',
      'calendar.events.individualKids': 'Individual lessons for kids',
      'calendar.events.individualAdults': 'Individual lessons for adults',
      'calendar.events.adultsBeginner': 'Adult beginners group',
      'calendar.events.adultsOnline': 'Adults online group (Google Meet)',
      'calendar.events.adultsGroup': 'Adults group',
      'calendar.events.excellenceCenter': 'Excellence Center for kids with Vajda Levente',
      'calendar.events.individualKidsVajda': 'Individual lessons for kids with Vajda Levente',
      'calendar.events.followSocial': 'Follow our events and competitions on Instagram / Facebook',
      'calendar.scheduleFor': 'Schedule for',
    },
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
