export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorImage?: string;
  date: string;
  category: string;
  readTime: string;
  image?: string;
  /**
   * "interview": smaller type, "### " lines are the questions (kept verbatim, numbers included),
   * and a line "<!-- more -->" hides the rest behind a "Read more" button.
   */
  format?: "interview";
}

export const blogPosts: Record<'ro' | 'en', BlogPost[]> = {
  ro: [
  {
    id: 5,
    title: "Interviu Modern Dads: ce îi învață șahul pe copii",
    excerpt: "Șahul îl învață pe copil să gândească înainte de a acționa. În timpul unei partide, își face un plan, calculează cu atenție urmările fiecărei mutări și caută soluții noi atunci când planul inițial nu mai funcționează.",
    image: "images/gallery/kids.webp",
    format: "interview",
    content: `# Interviu Modern Dads: ce îi învață șahul pe copii

### 1. De ce șah? Ce îi oferă unui copil șahul, dincolo de faptul că îl învață să joace?

Șahul îl învață pe copil să gândească înainte de a acționa. În timpul unei partide, își face un plan, calculează cu atenție urmările fiecărei mutări și caută soluții noi atunci când planul inițial nu mai funcționează. Își exersează, în același timp, gândirea strategică, precizia și creativitatea, iar fiecare partidă câștigată prin propriile eforturi îi oferă mai multă încredere în sine.

Aceste beneficii au și o bază științifică. Cercetătorii Giovanni Sala și Fernand Gobet, de la Universitatea din Liverpool, au analizat 24 de studii care au cuprins peste 5.000 de elevi și au constatat că lecțiile de șah sunt asociate cu progrese la matematică și în abilitățile cognitive generale.

Acest mod de a gândi se reflectă apoi la școală, în relațiile cu cei apropiați și în viață, în general. Un exemplu cunoscut este Demis Hassabis, fondatorul și directorul Google DeepMind, unul dintre cele mai importante laboratoare de inteligență artificială din lume. Hassabis are titlul FIDE de Candidat Maestru și a atins un Elo de 2300. Mai târziu a devenit unul dintre cei mai importanți cercetători în domeniul inteligenței artificiale, iar în 2024 a primit Premiul Nobel pentru Chimie. Acesta menționează că datorează șahului abilitățile cognitive dezvoltate de la o vârstă fragedă și curajul de a transforma ce pare imposibil în posibilitate.

### 2. Mulți părinți cred că șahul este „prea greu” sau prea serios pentru copiii mici. De la ce vârstă are sens să înceapă un copil?

Șahul nu este greu pentru copii. Antrenorii Clubului de Șah THE SQUARE sunt pregătiți să empatizeze și să adapteze stilul de predare pentru fiecare nivel. Copiii pot fi inițiați în șah încă de la vârsta de 4 ani și îl pot trata ca pe un joc despre imperii în care fiecare deschidere sau element tactic învățat este prezentat ca o poveste între personajele curții regale (piesele de joc). În funcție de etapa în șah la care se află, antrenorul îi încurajează și îi pregătește pentru fiecare pas.

<!-- more -->

### 3. Ce dezvoltă, concret, șahul la un copil?

Primul lucru care se schimbă este concentrarea. Cercetători de la Universitatea La Laguna din Spania au urmărit, timp de un an școlar, copii care făceau șah și i-au comparat cu colegi care practicau alte activități sportive. Cei de la șah erau mai atenți, aveau o memorie mai bună și se concentrau cu succes la alte materii școlare.

Un alt exemplu concret are loc în orașul Chennai, din India, unde șahul are o tradiție puternică. Un grup de psihologi și antrenori a lucrat timp de un an cu elevi din clasele a III-a – a IX-a. O parte dintre copii au făcut câte o oră de șah pe săptămână, iar ceilalți au continuat activitățile extrașcolare obișnuite. La sfârșitul anului, copiii care au făcut șah au obținut rezultate mai bune la testele de creativitate și de inteligență. A fost suficientă o oră pe săptămână, timp de un an, ca diferența să se vadă.

Șahul îi ajută și să-și stăpânească emoțiile: copilul învață să nu mute din impuls și să rămână calm atunci când greșește. Un studiu clinic realizat la Spitalul Universitar Puerta de Hierro din Madrid a arătat că adolescenții cu ADHD care au urmat un program de șah terapeutic și-au îmbunătățit controlul emoțiilor și atenția.

### 4. Șahul înseamnă și să pierzi. Cum îi ajută pe copii să învețe să piardă, să o ia de la capăt și să nu renunțe?

La șah se pierde des, mai ales la început, și este normal ca un copil să se supere sau chiar să plângă. Suntem alături de el, îl ascultăm și îl lăsăm să se liniștească.

Apoi ne uităm împreună la partidă și o analizăm cu atenție. De cele mai multe ori se învață mai multe lucruri utile dintr-o partidă pierdută decât dintr-o partidă câștigată. Iar progresul apare când copiii joacă cu adversari mai buni decât nivelul lor. De aceea, pierderile nu trebuie să fie motive de supărare, ci lecții asumate de șah în cadrul competiției, esențiale în progresul lor pe termen lung.

### 5. „Copilul meu nu are răbdare nici 5 minute.” Șahul poate ajuta sau trebuie mai întâi să existe răbdarea?

Răbdarea se clădește în timp. În general, copiii sunt energici, și pentru a sta concentrați la șah trebuie să fie într-adevăr captivați de acest joc. Aici apare contribuția instructorilor noștri, care le prezintă frumusețea șahului în cel mai distractiv și interesant mod posibil. Astfel ne diferențiem noi.

### 6. Cum arată prima întâlnire a unui copil cu șahul la Clubul de Șah THE SQUARE? Ce face concret și cum îl atrageți în joc?

În prima lecție, ne prezentăm, ne împrietenim și povestim despre frumusețea și importanța șahului. Nivelul în șah și cum înțelege copilul cel mai ușor informația urmează să fie evaluat de către antrenor printr-o partidă demonstrativă, exerciții sau prin discuții. Astfel, instructorul empatizează și creează un plan personalizat de lecții și de predare pentru o lună de curs (adică următoarele 4 ședințe), astfel încât experiența de învățare a elevului să fie cât mai interesantă și educativă.

### 7. Ce învață un copil dintr-o competiție de șah, dincolo de rezultat? Cum îl ajută să gestioneze emoțiile, presiunea, victoria și înfrângerea?

Competiția este momentul în care copilul pune în practică tot ce a învățat la lecții. La partidă își notează singur mutările, își gestionează timpul pe ceas și ia fiecare decizie pe cont propriu. Pentru mulți copii, prima competiție este și momentul în care descoperă cât de multe pot face singuri.

Emoțiile fac parte din joc, mai ales la început. Înainte de concurs, îi învățăm câteva obiceiuri simple: să nu se grăbească atunci când au de făcut un plan de joc important, să se gândească doar la partidă și să fie atenți, ca să poată pune în practică cunoștințele teoretice învățate la clasă. Cu fiecare competiție, presiunea devine mai ușor de gestionat.

Competiția îi învață, de asemenea, să câștige și să piardă cu eleganță. După fiecare partidă, indiferent de rezultat, copiii își strâng mâna. Cel care a câștigat este încurajat să se bucure fără să se laude față de adversar, iar cel care a pierdut învață să se adapteze, pentru că, peste puțin timp, începe runda următoare.

Și, nu în ultimul rând, competițiile înseamnă prietenii noi, drumuri făcute împreună cu colegii de club și sentimentul că fac parte dintr-o echipă.

### 8. „Eu nu știu să joc șah. Cum îl ajut pe copil să exerseze?” Este acesta un impediment? Ce opțiuni are părintele?

Nu este deloc un impediment. Mulți dintre părinții copiilor talentați nu joacă șah, iar copiii lor progresează foarte frumos. Pentru un copil, sprijinul moral al părintelui contează mult mai mult decât cunoștințele lui de șah.

Acasă, cel mai mult ajută ca părintele să verifice dacă cel mic și-a făcut exercițiile primite de la antrenor. Nu contează dacă toate sunt rezolvate corect; important este să le fi lucrat singur.

La fel de importantă este colaborarea cu instructorul. Când părintele aplică indicațiile primite, copilul progresează mai ușor, iar progresul lui este, pentru noi, cel mai important lucru. De aceea, este esențial să existe încredere între familie și antrenor.

La competiții, indiferent de rezultat, rolul părintelui este să-l încurajeze și să-i ofere tot sprijinul de care are nevoie. Pregătirea sportivă și deciziile legate de evoluția lui în șah rămân în responsabilitatea instructorului.

### 9. Ce înseamnă șahul pentru tine și ce te face să-l iubești?

Șahul pentru mine înseamnă viața în miniatură. Gândirea strategică pe care am format-o în șah mă ajută în gestionarea clubului de șah, a proiectelor profesionale și personale pe care le desfășor. Cele mai frumoase amintiri din copilărie se leagă de participări la competiții internaționale, antrenamente, premii și prietenii cu colegii mei din această lume specială.

Apreciez mult șahul față de alte sporturi pentru că se acordă merit corect, în proporție cu munca depusă. Cine este motivat să învețe șah serios poate beneficia de o carieră deosebită și i se pot acorda premii și recunoaștere importantă.

Ne dorim ca prin clubul de șah THE SQUARE să oferim o platformă de educație care să ofere copiilor și adulților aripi în zborul către planurile și visele lor. Bucuria noastră cea mai mare este să își atingă obiectivele, să își depășească limitele și să fie surprinși de propriul potențial.

Interviul a fost publicat pe [Modern Dads](https://moderndads.ro/sahul-pentru-copii-beneficii-si-lectii-pentru-viata/).`,
    author: "Georgiana Stanciu",
    authorImage: "/images/team/georgiana-v2.webp",
    date: "10 decembrie 2026",
    category: "Educație prin șah",
    readTime: "7 min",
  },
  {
    id: 4,
    title: "Redescoperirea șahului într-o lume digitală",
    excerpt: "Să redescoperi șahul după mulți ani de pauză este asemenea mersului pe bicicletă: încă stăpânești bazele, dar nu poți spune că ai cel mai lin drum. Odată cu anul 2026, am descoperit TheSquare și serile sociale de șah organizate de aceștia.",
    image: "images/gallery/chess-evenings.jpg",
    content: `# Redescoperirea șahului într-o lume digitală

Să redescoperi șahul după mulți ani de pauză este asemenea mersului pe bicicletă: încă stăpânești bazele, dar nu poți spune că ai cel mai lin drum. Părinții mei și domnul profesor de educație fizică din clasele primare sunt cei de la care am învățat care este mersul pieselor pe tablă. Totuși, abia mult mai târziu aveam să descopăr complexitatea acestui joc.

## Întoarcerea la tablă

Viața și-a urmat cursul. Facultatea și mutarea la București au făcut ca această pasiune să rămână undeva în amintirile copilăriei mele, cu mici momente ocazionale în care mai exploram șahul online. Odată cu anul 2026, din dorința de a mai evada din universul preponderent digital spre care ne îndreptăm, am descoperit TheSquare și serile sociale de șah organizate de aceștia. Încă de la primele întâlniri am redescoperit bucuria jocului față în față. Este o experiență diferită să ai în fața ta un partener cu care, la finalul partidei, poți discuta strategiile, analiza mutările, împărtăși sfaturi și chiar râde de propriile greșeli care, în acel moment, păreau o alegere bună. Mediul șahului online te privează adesea de astfel de interacțiuni.

## Ce mă învață șahul

Dacă m-ar întreba cineva de ce îmi place șahul în mod deosebit, nu aș ști exact ce să răspund, dar este cert faptul că acesta mă învață foarte multe lucruri. Mă învață să am răbdare și să nu iau decizii pripite, să îmi organizez gândurile, să anticipez, să mă adaptez la mișcările celuilalt jucător și să perseverez indiferent de care se prognozează a fi finalul. Una dintre intrigile acestui sport este că uneori o singură mișcare greșită poate costa întregul joc. În același timp, tocmai asta te învață să perseverezi și să duci partida până la capăt, indiferent de rezultat. De multe ori, cele mai interesante lecții le învăț din jocurile pe care le pierd, dar asta se datorează și oamenilor pe care îi întâlnesc, oameni care joacă șah din același motiv ca și mine: pentru că le aduce bucurie.

## Un nou început

Nu în ultimul rând, fiecare șah mat nu este decât un nou început, o nouă rundă în care poți lua totul de la capăt și face alegeri mai bune.`,
    author: "Georgiana Horobeanu",
    date: "30 martie 2026",
    category: "Comunitate",
    readTime: "4 min",
  },
  {
    id: 3,
    title: "Cum să înveți deschiderile corect: Renunță la memorarea oarbă a variantelor",
    excerpt: "În ultimii 17 ani am observat un punct comun în eșecurile multor jucători: mulți cred că învățarea deschiderilor înseamnă memorarea lor. Teoria are un rol important, însă devine utilă abia după ce înțelegi structurile, ideile și planurile specifice fiecărei poziții.",
    image: "images/banner/chess-board.jpg",
    content: `# Cum să înveți deschiderile corect: Renunță la memorarea oarbă a variantelor

**De Vlad Ghiță (Elo 2044), Instructor FIDE**

În ultimii 17 ani am avut ocazia să vorbesc cu sute de jucători de șah, de la amatori întâlniți prin cafenele sau comunități online până la mari maeștri care analizează poziții ore întregi. În toată această perioadă am observat un punct comun în eșecurile multor jucători care încearcă să progreseze. Mulți cred că învățarea deschiderilor înseamnă memorarea lor, iar obsesia pentru teorie le blochează înțelegerea reală a jocului. Se laudă cu colecții uriașe de cursuri pe Chessable și cu mii de puncte de experiență, dar la prima deviere serioasă în partidă se pierd complet, deoarece au memorat ce să mute și nu au înțeles de ce.

Teoria are un rol important, însă devine utilă abia după ce înțelegi structurile, ideile și planurile specifice fiecărei poziții. Iar toate acestea se acumulează în primul rând din jocul activ și din analiză, nu din recitarea unor linii lungi în care nu vei ajunge niciodată în practică.

## Uneltele potrivite pentru jucătorul modern

Jucătorii cu care am progresat cel mai mult nu sunt cei care pot recita 20 de mutări din Siciliana Najdorf la orice oră, ci cei care au învățat să folosească tehnologia în mod inteligent. Preferă să joace, să își analizeze partidele imediat și să observe unde se simt nesiguri, în loc să repete variante rare care nu apar în realitate. Șahul este un joc practic și nu un obiect de studiu pur academic, iar eu încerc să îmi păstrez această abordare jucând constant turnee de șah clasic și confruntându-mă cu aceleași probleme ca elevii mei.

Recomand în continuare baza de date Lichess Masters DB, deoarece oferă milioane de partide de nivel înalt și este gratuită. Nu folosiți baza doar pentru a vedea mutarea cea mai populară. Căutați și motivele din spatele mutărilor secundare. Întrebați-vă ce nuanță a vrut marele maestru să exploateze sau ce structură a dorit să evite. În plus, platforme precum Chessbook.com au democratizat pregătirea modernă. Ai posibilitatea să îți creezi un repertoriu personalizat, adaptat stilului tău și erorilor tipice ale jucătorilor din intervalul tău de rating. Este inutil să înveți o variantă de remiză jucată în turneele de elită dacă adversarii tăi fac o inexactitate strategică la mutarea 7 și tu nu știi cum să profiți.

## Repertoriul ca extensie a personalității

Un repertoriu de deschideri reflectă stilul și preferințele tale în șah la fel cum preferințele tale artistice sau muzicale spun ceva despre tine. Nu poți copia repertoriul unui mare maestru și să te aștepți la aceleași rezultate, pentru că nu ai aceeași structură de gândire, aceeași experiență sau același tip de încredere în anumite poziții.

Pentru a găsi direcția potrivită trebuie să te înțelegi pe tine ca jucător. Întreabă-te ce fel de poziții simți natural. Preferi centrele deschise în care calculul este esențial, centrele închise unde manevrele lente domină, pozițiile cu rocade opuse unde ritmul decide totul sau finalurile tehnice unde avantajele mici contează cel mai mult? Un jucător care apreciază ordinea și planurile clare se va frustra în Gambitul Regelui, iar un jucător creativ și agresiv se va simți îngrădit în Gambitul Damei.

## O nouă paradigmă de învățare

Scopul acestui articol este să ofere un punct de referință pentru oricine vrea să învețe deschideri fără să acumuleze frustrare inutilă. La The Square Chess Club nu încercăm să pregătim roboți care repetă variante, ci jucători care înțeleg ideile din spatele pozițiilor. Fiecare elev are obiective diferite și stiluri diferite, iar predarea standardizată nu le poate servi tuturor. Rolul unui antrenor nu este să dea lista de mutări, ci să formeze capacitatea elevului de a înțelege structurile și planurile.

Data viitoare când vrei să înveți o deschidere nouă nu începe prin a memora variante. Începe prin a juca și a vedea dacă îți place tipul de poziție la care ajungi. Este exact ca atunci când cauți aroma preferată de înghețată. Poți gusta zece până o găsești pe cea potrivită. La fel și cu deschiderile. Iar după ce ai găsit una care îți place, aplică un proces simplu de aprofundare.

## Pași pentru învățarea corectă a unei deschideri

1. Joacă 5 partide în deschiderea aleasă, ideal șah rapid. Concentrează-te pe pozițiile în care nu ai știut ce plan să alegi.
2. Notează momentele în care ai simțit că ai pierdut firul jocului.
3. Compară-ți intuiția cu Lichess Masters DB. Caută ideile, nu secvențele exacte. Vezi de ce Stockfish nu este de acord cu secvența aleasă de tine.
4. Identifică structura principală de pioni și planurile tipice pentru ambele culori prin studierea unor partide-model. Aceasta este esența deschiderii, nu o variantă cu 20 de mutări.
5. Abia după ce ai înțeles ideile verifică teoria în profunzime pentru a confirma și rafina detaliile.
6. Repetă primii 5 pași.

## Concluzie

Un repertoriu eficient nu este o listă de variante memorate, ci rezultatul înțelegerii autentice a pozițiilor la care ajungi. Dacă aplici procesul de mai sus, orice deschidere devine mai clară, mai logică și mult mai potrivită stilului tău. Începe prin a testa, analizează ce îți place cu adevărat și abia apoi construiește teoria. Doar așa transformi deschiderea dintr-un exercițiu de memorie într-o armă care te va ajuta în partide reale.`,
    author: "Vlad Ghiță",
    authorImage: "/images/team/vlad.jpg",
    date: "15 ianuarie 2026",
    category: "Repertoriu în șah",
    readTime: "8 min",
  },
  {
    id: 2,
    title: "Șahul și medicina sportivă: Cum îți antrenezi corpul pentru performanță mentală",
    excerpt: `Șahul este o disciplină sportivă recunoscută internațional, care impune o solicitare fiziologică și psihologică comparabilă cu sporturile de anduranță.`,
    image: "images/team/dr-irina-tecioiu.jpg",
    content: `# Șahul și medicina sportivă: Cum îți antrenezi corpul pentru performanță mentală

Șahul este o disciplină sportivă recunoscută internațional, care impune o solicitare fiziologică și psihologică comparabilă cu sporturile de anduranță. Medicina sportivă a început să acorde o atenție sporită șahului datorită impactului său asupra sistemului nervos central și a răspunsurilor metabolice complexe.

Contrar aparențelor, un jucător de șah de performanță consumă o cantitate enormă de energie în timpul unei partide lungi (care poate dura 4-6 ore).

* **Consum energetic:** Studiile arată că un șahist poate arde între 200-600 de calorii pe partidă (comparabil cu o oră de tenis), iar în zile intense de turneu consumul total poate depăși semnificativ media zilnică. Acest consum crescut se datorează stresului mental, ritmului cardiac ridicat și tensiunii arteriale elevate.

* **Răspunsul cardiovascular:** În momentele critice ale partidei, ritmul cardiac poate atinge vârfuri de 150-180 bpm la jucătorii de elită (conform măsurătorilor de la turneele profesioniste). Media pe parcursul unei partide este de 80-130 bpm, cu creșteri semnificative în momentele decisive.

* **Glicogenul și oxigenul:** Creierul (care reprezintă aproximativ 2% din greutatea corpului) consumă în jur de 20% din oxigenul și glucoza organismului, chiar și în repaus – acest consum rămâne relativ constant indiferent de nivelul de activitate mentală.

Pentru un șahist, pregătirea fizică nu are scopul de a dezvolta masa musculară, ci de a susține anduranța mentală, de a optimiza oxigenarea creierului și de a preveni durerile posturale.

Iată un plan de exerciții recomandat pentru sportivi „ai minții":

## 1. Antrenamentul Cardiovascular (Anduranță)

Inima trebuie să fie capabilă să pompeze sânge eficient către creier timp de mai multe ore, chiar și atunci când corpul este sub stres.

* **Alergare ușoară sau Înot:** 30-40 de minute, de 3 ori pe săptămână. Menținerea unui ritm constant ajută la antrenarea sistemului respirator.

* **Mersul alert:** Dacă alergarea este prea intensă, 5 km de mers rapid pe zi îmbunătățesc circulația periferică și reduc nivelul de cortizol (hormonul stresului).

## 2. Exerciții Posturale (Prevenirea „Cifozei Șahistului")

Statul aplecat deasupra tablei ore în șir duce la dureri de spate și gât, care distrag atenția.

* **„Superman":** Întins pe burtă, ridică simultan brațele și picioarele. Întărește mușchii erectori spinali.

![Superman Exercise](/images/blog/superman-exercise.webp)
*Photo from: https://www.coachweb.com/back-exercises/1726/how-to-do-the-superman-exercise*

* **Retracții scapulare:** Strângerea omoplaților la spate (ca și cum ai vrea să ții un creion între ei). Corectează umerii aduși în față.

* **Plank (Scândura):** 30-60 de secunde. Un „core" (abdomen și spate) puternic îți permite să stai drept pe scaun fără a obosi muscular.

![Plank Exercise](/images/blog/plank-exercise.webp)
*Photo from: https://www.vitacost.com/blog/what-muscles-do-planks-work/*

## 3. Exerciții pentru Ochi (Focus Vizual)

Oboseala oculară este una dintre principalele cauze ale pierderii concentrării.

* **Regula 20-20-20:** La fiecare 20 de minute (sau după fiecare secvență intensă de calcul), privește un obiect aflat la 20 de picioare (aproximativ 6 metri) distanță, timp de 20 de secunde.

* **„Opturi" vizuale:** Mișcă ochii desenând cifra 8 în aer, fără a mișca capul, pentru a relaxa mușchii oculomotori.

## 4. Tehnici de Respirație (Controlul Emoțiilor)

În momentele de criză de timp sau când adversarul face o mutare neașteptată, adrenalina crește.

* **Respirația este foarte importantă** și tehnica **Box Breathing** ajută extrem de mult: Inspiră 4 secunde, menține 4 secunde, expiră 4 secunde, menține 4 secunde. Aceasta „păcălește" sistemul nervos să treacă din starea de „luptă sau fugă" în starea de calm și analiză.

---

## Bibliografie

1. Troubat, N., Fargeas-Gluck, M. A., Tulppo, M., & Dugué, B. (2009). The stress of chess players as a model to study the effects of psychological stimuli on physiological responses: An example of substrate oxidation and heart rate variability in man. *European Journal of Applied Physiology*, 105(3), 343-349.

2. Raichle, M. E., & Gusnard, D. A. (2002). Appraising the brain's energy budget. *Proceedings of the National Academy of Sciences*, 99(16), 10237-10239.

3. Mergenthaler, P., Lindauer, U., Dienel, G. A., & Meisel, A. (2013). Sugar for the brain: the role of glucose in physiological and pathological brain function. *Trends in Neurosciences*, 36(10), 587-597.

4. Fuentes-García, J. P., Villafaina, S., Collado-Mateo, D., de la Vega, R., Gusi, N., & Clemente-Suárez, V. J. (2019). Differences Between High vs. Low Performance Chess Players in Heart Rate Variability During Chess Problems. *Frontiers in Psychology*, 10, 409.

5. Kumar, A. (2019). The grandmaster diet: How to lose weight while barely moving. *ESPN*. https://www.espn.com/espn/story/_/id/27593253/

6. Chovatiya, J. (2023). Physiological factors that can significantly impact your game. *ChessBase*. https://en.chessbase.com/post/physiological-factors-that-can-significantly-impact-your-game

7. Rodoplu, C., Arabacı, R., & Gorgulu, R. (2022). The Comparison of Heart Rate Variability and Energy Expenditure of Chess Players between a Chess Game and Physical Activity. *Baltic Journal of Health and Physical Activity*, 14(3).

8. Strandberg, O. (2025). Chess Grandmasters Do Not Burn 6000 Calories Per Day. *Substack*. https://strandbergbio.substack.com/p/chess-grandmasters-do-not-burn-6000`,
    author: "Dr. Irina Tecioiu",
    authorImage: "/images/team/dr-irina-tecioiu.jpg",
    date: "20 februarie 2026",
    category: "Sănătate",
    readTime: "6 min",
  },
  {
    id: 1,
    title: "Vlad a scris o carte despre ratingul în șah!",
    excerpt: "O analiză a datelor FIDE din 2021-2025 dezvăluie o fragmentare profund încorporată în sistemul de rating. Un 1900 din Hanoi are o forță competitivă pe care un 1900 din Viena nu o are. Același număr, abilități diferite.",
    image: "images/blog/rating-revolution-cover.webp",
    content: `# Vlad a scris o carte despre ratingul în șah!
## The Rating Revolution

**De Vlad Ghiță, Instructor FIDE**

## Introducere

Cercetarea datelor FIDE din 2021-2025 dezvăluie „o fragmentare profund încorporată" în sistemul de rating. Aceste descoperiri sunt rezumate în cartea „The Rating Revolution", care include o prefață de GM Levon Aronian.

## Un scenariu familiar

Imaginează-ți: un jucător cu rating 1900 remizează împotriva unui junior cu rating 1500, jucând egal pe tot parcursul partidei. În ciuda rezultatului obiectiv corect, jucătorul cu rating mai mare pierde 8.4 puncte Elo. Aceasta nu mai este „zgomot rar" – este un pattern repetabil în pool-ul FIDE modern.

Ideea centrală: **Dacă un 1900 nu este un 1900 peste tot, există un arbitraj sistematic de rating care împinge unii jucători în jos și îi ridică pe alții.**

## Promisiunea originală a lui Elo

Când FIDE a adoptat sistemul lui Arpad Elo în 1970, prima listă de rating din 1971 conținea doar 592 de jucători, toți peste 2200, cu Bobby Fischer în frunte la 2760. Sistemul presupunea că calitatea ratingului rămâne consistentă indiferent de locație.

Pool-ul s-a extins dramatic de atunci. Până în decembrie 2025, lista a crescut la 528.064 de jucători – aproximativ trei ordine de mărime mai mare. Transformarea a mutat șahul de la „un club exclusivist la un sistem de masă", dar parametrii de operare rămân calibrați pentru condițiile anilor 1970.

## Taxa ascunsă a deflației

Conceptul de „taxă de deflație" reprezintă extragerea sistematică de rating de la jucătorii consacrați de către nou-veniții subevaluați. În federațiile izolate cu joc transfrontalier limitat, nepotrivirile se acumulează și creează costuri măsurabile.

**Exemplu de mecanism:** Un spaniol cu 1900 înfruntă un junior indian cu rating 1500, dar care joacă la nivel de 1900:
- Formula Elo prezice 92% probabilitate de câștig pentru cel cu 1900
- Rezultatul real este 50-50 (jucători egali)
- Adultul pierde 8.4 puncte în ciuda jocului corect

![Grafic extragere rating](/images/blog/viz-extraction-wedge.png)

## Schimbări de rating pe cohorte de vârstă

![Grafic lag rating pe vârste](/images/blog/viz-rating-lag.png)

Analiza vitezei ratingului pe demografice relevă:

- **Sub 18 ani:** Câștiguri clare de rating; reformele din martie 2024 au redus subevaluarea la intrare
- **19-34 ani:** Viteză medie aproape de zero, mascând polarizare internă
- **35-49 ani:** Viteză ușor negativă; demograficul adult de bază dezavantajat
- **50+ ani:** Cel mai abrupt declin de viteză; această cohortă „plătește cea mai mare parte a corecției sistemului"

## Când un 1900 nu este un 1900 peste tot

O descoperire critică: „În jocurile transfrontaliere, federația prezice performanța mai bine decât ratingul."

Am analizat aproximativ 200.000 de jocuri clasice transfrontaliere din 2025 folosind un „model recursiv, ajustat pentru călătorii".

![Harta performanței transfrontaliere](/images/blog/viz-cbpi-map.png)

**Descoperiri cheie pe geografie:**
- Jucători vietnamezi: +101 Elo subevaluare
- Jucători chinezi: +100 Elo subevaluare
- Jucători uzbeci: +96 Elo subevaluare
- Jucători elvețieni: -64 Elo supraevaluare
- Jucători austrieci: -64 Elo supraevaluare

**Un 1900 din Hanoi are o forță competitivă pe care un 1900 din Viena nu o are. Același număr, abilități diferite.**

## Serbia: Un studiu de caz

Jucătorii sârbi oferă un coridor de convergență unde subevaluarea externă se corectează:
- Împotriva germanilor: -8 Elo diferență
- Împotriva turcilor: -127 Elo diferență
- Împotriva indienilor: -101 Elo diferență
- Împotriva mongolilor: -171 Elo diferență

## Răscruce strategică

Insight-ul fundamental: „Șahul modern rulează o singură monedă globală pe piețe locale parțial deconectate."

**Consecințe practice:**
- Remizele obiectiv corecte pot costa rating din cauza nepotrivirii așteptărilor
- Cohortele adulte subvenționează convergența rapidă a juniorilor
- Jucătorii călători fac punte între insulele de rating
- Numere identice reprezintă forțe competitive semnificativ diferite în funcție de locație

Contraargumentul încurajator: „Aceste distorsiuni sunt măsurabile. Problemele măsurabile pot fi rezolvate cu numere."

## Întrebarea centrală

Articolul pune o întrebare structurală pentru comunitatea de șah: **Ar trebui un rating global să țintească stabilitate istorică sau recalibrare continuă pentru a reflecta cum evoluează jocul de fapt?**

## Concluzie

„Lag-ul" de rating este distinct de noroc – este măsurabil și reparabil. Experiențele reale din turnee sunt „primul semnal că ceva structural se întâmplă sub suprafață."

Pentru mai multe detalii, cartea „The Rating Revolution" explorează soluții dincolo de diagnostic, cu accent pe recalibrarea ratingurilor globale fără a abandona principiile fundamentale ale lui Elo.

**Cumpără cartea:** [vladchess.com/rating-revolution](https://vladchess.com/rating-revolution)`,
    author: "Vlad Ghiță",
    authorImage: "/images/team/vlad.jpg",
    date: "17 februarie 2026",
    category: "The Rating Revolution",
    readTime: "10 min",
  },
  ],
  en: [
  {
    id: 5,
    title: "Modern Dads interview: what chess teaches children",
    excerpt: "Chess teaches a child to think before acting. During a game, they make a plan, carefully calculate the consequences of each move and look for new solutions when the original plan no longer works.",
    image: "images/gallery/kids.webp",
    format: "interview",
    content: `# Modern Dads interview: what chess teaches children

### 1. Why chess? What does chess give a child, beyond teaching them how to play?

Chess teaches a child to think before acting. During a game, they make a plan, carefully calculate the consequences of each move and look for new solutions when the original plan no longer works. At the same time, they practise strategic thinking, precision and creativity, and every game won through their own efforts gives them more self-confidence.

These benefits also have a scientific basis. Researchers Giovanni Sala and Fernand Gobet, of the University of Liverpool, analysed 24 studies covering more than 5,000 pupils and found that chess lessons are associated with progress in mathematics and in general cognitive skills.

This way of thinking then shows at school, in relationships with those close to them and in life in general. A well-known example is Demis Hassabis, founder and CEO of Google DeepMind, one of the most important artificial intelligence laboratories in the world. Hassabis holds the FIDE title of Candidate Master and reached an Elo of 2300. He later became one of the most important researchers in artificial intelligence, and in 2024 he received the Nobel Prize in Chemistry. He says he owes to chess the cognitive skills he developed from an early age and the courage to turn what seems impossible into possibility.

### 2. Many parents think chess is “too hard” or too serious for young children. At what age does it make sense for a child to start?

Chess is not hard for children. The coaches of THE SQUARE Chess Club are trained to empathise and to adapt their teaching style to every level. Children can be introduced to chess from the age of 4 and can treat it as a game about empires, in which every opening or tactical element they learn is presented as a story between the characters of the royal court (the chess pieces). Depending on the stage they have reached in chess, the coach encourages them and prepares them for each step.

<!-- more -->

### 3. What, concretely, does chess develop in a child?

The first thing that changes is concentration. Researchers at the University of La Laguna in Spain followed, for one school year, children who played chess and compared them with classmates who did other sports. The children who played chess were more attentive, had a better memory and concentrated successfully on other school subjects.

Another concrete example comes from the city of Chennai, in India, where chess has a strong tradition. A group of psychologists and coaches worked for a year with pupils in grades 3 to 9. Some of the children had one hour of chess a week, while the others continued their usual extracurricular activities. At the end of the year, the children who played chess achieved better results on creativity and intelligence tests. One hour a week, for one year, was enough for the difference to show.

Chess also helps them master their emotions: the child learns not to move on impulse and to stay calm when they make a mistake. A clinical study carried out at the Puerta de Hierro University Hospital in Madrid showed that teenagers with ADHD who followed a therapeutic chess programme improved their emotional control and attention.

### 4. Chess also means losing. How does it help children learn to lose, start again and not give up?

In chess you lose often, especially at the beginning, and it is normal for a child to get upset or even cry. We stay by their side, listen to them and let them calm down.

Then we look at the game together and analyse it carefully. Most of the time, you learn more useful things from a lost game than from a won one. And progress comes when children play opponents stronger than their own level. That is why losses should not be a reason to be upset, but chess lessons accepted as part of competition, essential to their long-term progress.

### 5. “My child doesn't have patience for even 5 minutes.” Can chess help, or does the patience have to come first?

Patience is built over time. Children are generally full of energy, and to stay focused on chess they really have to be captivated by the game. This is where our instructors come in, presenting the beauty of chess in the most fun and interesting way possible. This is what sets us apart.

### 6. What does a child's first encounter with chess look like at THE SQUARE Chess Club? What do they actually do, and how do you draw them into the game?

In the first lesson, we introduce ourselves, make friends and talk about the beauty and importance of chess. The coach then assesses the child's chess level and how they understand information most easily, through a demonstration game, exercises or conversation. In this way, the instructor empathises and creates a personalised plan of lessons and teaching for one month of classes (that is, the next 4 sessions), so that the pupil's learning experience is as interesting and educational as possible.

### 7. What does a child learn from a chess competition, beyond the result? How does it help them manage emotions, pressure, victory and defeat?

A competition is the moment when the child puts into practice everything they have learned in lessons. During the game, they write down their own moves, manage their time on the clock and make every decision on their own. For many children, their first competition is also the moment they discover how much they can do by themselves.

Emotions are part of the game, especially at the beginning. Before a tournament, we teach them a few simple habits: not to rush when they have an important game plan to make, to think only about the game and to stay attentive, so they can put into practice the theory they learned in class. With every competition, the pressure becomes easier to manage.

Competition also teaches them to win and lose gracefully. After every game, whatever the result, the children shake hands. The winner is encouraged to be happy without boasting in front of the opponent, and the one who lost learns to adapt, because the next round starts shortly afterwards.

And last but not least, competitions mean new friendships, trips with club-mates and the feeling of being part of a team.

### 8. “I don't know how to play chess. How can I help my child practise?” Is this an obstacle? What options does the parent have?

It is not an obstacle at all. Many parents of talented children do not play chess, and their children make very good progress. For a child, a parent's moral support matters much more than their chess knowledge.

At home, what helps most is for the parent to check whether the child has done the exercises the coach gave them. It does not matter whether they are all solved correctly; what matters is that they worked on them alone.

Working together with the instructor is just as important. When the parent applies the guidance they receive, the child progresses more easily, and the child's progress is, for us, the most important thing. That is why trust between the family and the coach is essential.

At competitions, whatever the result, the parent's role is to encourage the child and give them all the support they need. Sporting preparation and decisions about the child's development in chess remain the instructor's responsibility.

### 9. What does chess mean to you, and what makes you love it?

For me, chess is life in miniature. The strategic thinking I developed through chess helps me run the chess club and the professional and personal projects I am involved in. My most beautiful childhood memories are of taking part in international competitions, training, awards and friendships with my peers in this special world.

I value chess highly compared with other sports because merit is awarded fairly, in proportion to the work put in. Anyone motivated to learn chess seriously can have a remarkable career and can receive important awards and recognition.

Through THE SQUARE chess club, we want to offer an educational platform that gives children and adults wings on their way to their plans and dreams. Our greatest joy is to see them reach their goals, go beyond their limits and be surprised by their own potential.

The interview was published in Romanian on [Modern Dads](https://moderndads.ro/sahul-pentru-copii-beneficii-si-lectii-pentru-viata/). English translation by THE SQUARE.`,
    author: "Georgiana Stanciu",
    authorImage: "/images/team/georgiana-v2.webp",
    date: "December 10, 2026",
    category: "Education through chess",
    readTime: "7 min",
  },
  {
    id: 4,
    title: "The Rediscovery of Chess in a Digital World",
    excerpt: "Rediscovering chess after many years of pause is like riding a bicycle: you still master the basics, but you can't say you have the smoothest ride. In 2026, I discovered TheSquare and their social chess evenings.",
    image: "images/gallery/chess-evenings.jpg",
    content: `# The Rediscovery of Chess in a Digital World

Rediscovering chess after many years of pause is like riding a bicycle: you still master the basics, but you can't say you have the smoothest ride. My parents and my physical education teacher from primary school are the ones who taught me how the pieces move on the board. However, it was only much later that I would discover the complexity of this game.

## Returning to the Board

Life took its course. University and moving to Bucharest meant this passion remained somewhere in my childhood memories, with occasional moments when I would explore online chess. In 2026, driven by the desire to escape the predominantly digital world we are heading towards, I discovered TheSquare and their social chess evenings. From the very first meetups, I rediscovered the joy of playing face to face. It is a different experience to have a partner in front of you with whom, at the end of the game, you can discuss strategies, analyze moves, share advice, and even laugh at your own mistakes which, in that moment, seemed like a good choice. The online chess environment often deprives you of such interactions.

## What Chess Teaches Me

If someone asked me why I particularly enjoy chess, I wouldn't know exactly what to answer, but it is certain that it teaches me a great many things. It teaches me to be patient and not make hasty decisions, to organize my thoughts, to anticipate, to adapt to the other player's moves, and to persevere regardless of what the outcome is predicted to be. One of the intrigues of this sport is that sometimes a single wrong move can cost you the entire game. At the same time, that is precisely what teaches you to persevere and play the game through to the end, regardless of the result. Many times, the most interesting lessons come from the games I lose, but that is also thanks to the people I meet — people who play chess for the same reason as me: because it brings them joy.

## A New Beginning

Last but not least, every checkmate is nothing but a new beginning, a new round in which you can start all over again and make better choices.`,
    author: "Georgiana Horobeanu",
    date: "March 30, 2026",
    category: "Community",
    readTime: "4 min",
  },
  {
    id: 3,
    title: "How to Learn Openings Correctly: Stop Blindly Memorizing Variations",
    excerpt: "Over the past 17 years, I've observed a common point in the failures of many players: many believe that learning openings means memorizing them. Theory plays an important role, but it only becomes useful after you understand the structures, ideas, and plans specific to each position.",
    image: "images/banner/chess-board.jpg",
    content: `# How to Learn Openings Correctly: Stop Blindly Memorizing Variations

**By Vlad Ghiță (Elo 2044), FIDE Instructor**

Over the past 17 years, I've had the opportunity to speak with hundreds of chess players, from amateurs met in cafes or online communities to grandmasters who analyze positions for hours on end. Throughout this period, I've observed a common point in the failures of many players trying to progress. Many believe that learning openings means memorizing them, and the obsession with theory blocks their real understanding of the game. They boast about huge collections of courses on Chessable and thousands of experience points, but at the first serious deviation in a game, they get completely lost because they memorized what to move rather than understanding why.

Theory plays an important role, but it only becomes useful after you understand the structures, ideas, and plans specific to each position. And all of this accumulates primarily from active play and analysis, not from reciting long lines you'll never reach in practice.

## The Right Tools for the Modern Player

The players I've progressed with the most are not those who can recite 20 moves from the Sicilian Najdorf at any hour, but those who have learned to use technology intelligently. They prefer to play, analyze their games immediately, and observe where they feel uncertain, instead of repeating rare variations that don't appear in reality. Chess is a practical game, not a purely academic subject of study, and I try to maintain this approach by constantly playing classical chess tournaments and facing the same problems as my students.

I continue to recommend the Lichess Masters DB database because it offers millions of high-level games and is free. Don't use the database just to see the most popular move. Also look for the reasons behind secondary moves. Ask yourself what nuance the grandmaster wanted to exploit or what structure they wanted to avoid. Additionally, platforms like Chessbook.com have democratized modern preparation. You have the ability to create a personalized repertoire, adapted to your style and the typical errors of players in your rating range. It's useless to learn a draw variation played in elite tournaments if your opponents make a strategic inaccuracy at move 7 and you don't know how to take advantage.

## The Repertoire as an Extension of Personality

An opening repertoire reflects your style and preferences in chess just as your artistic or musical preferences say something about you. You can't copy a grandmaster's repertoire and expect the same results because you don't have the same thinking structure, the same experience, or the same type of confidence in certain positions.

To find the right direction, you need to understand yourself as a player. Ask yourself what kind of positions you feel naturally. Do you prefer open centers where calculation is essential, closed centers where slow maneuvers dominate, positions with opposite castling where tempo decides everything, or technical endgames where small advantages matter most? A player who appreciates order and clear plans will be frustrated in the King's Gambit, and a creative, aggressive player will feel constrained in the Queen's Gambit.

## A New Learning Paradigm

The purpose of this article is to offer a reference point for anyone who wants to learn openings without accumulating unnecessary frustration. At The Square Chess Club, we don't try to train robots who repeat variations, but players who understand the ideas behind positions. Each student has different goals and different styles, and standardized teaching cannot serve everyone. The role of a coach is not to give a list of moves, but to develop the student's ability to understand structures and plans.

Next time you want to learn a new opening, don't start by memorizing variations. Start by playing and seeing if you like the type of position you reach. It's exactly like when you're looking for your favorite ice cream flavor. You can taste ten until you find the right one. The same goes for openings. And after you've found one you like, apply a simple deepening process.

## Steps for Correctly Learning an Opening

1. Play 5 games in the chosen opening, ideally rapid chess. Focus on positions where you didn't know what plan to choose.
2. Note the moments when you felt you lost the thread of the game.
3. Compare your intuition with Lichess Masters DB. Look for ideas, not exact sequences. See why Stockfish disagrees with your chosen sequence.
4. Identify the main pawn structure and typical plans for both colors by studying model games. This is the essence of the opening, not a 20-move variation.
5. Only after you understand the ideas, check the theory in depth to confirm and refine the details.
6. Repeat the first 5 steps.

## Conclusion

An efficient repertoire is not a list of memorized variations, but the result of authentic understanding of the positions you reach. If you apply the process above, any opening becomes clearer, more logical, and much more suited to your style. Start by testing, analyze what you really like, and only then build the theory. Only this way do you transform the opening from a memory exercise into a weapon that will help you in real games.`,
    author: "Vlad Ghiță",
    authorImage: "/images/team/vlad.jpg",
    date: "January 15, 2026",
    category: "Chess Repertoire",
    readTime: "8 min",
  },
  {
    id: 2,
    title: "Chess and Sports Medicine: How to Train Your Body for Mental Performance",
    excerpt: "Chess is an internationally recognized sport discipline that demands physiological and psychological stress comparable to endurance sports. A chess player can burn up to 6,000 calories in a single tournament day.",
    image: "images/team/dr-irina-tecioiu.jpg",
    content: `# Chess and Sports Medicine: How to Train Your Body for Mental Performance

Chess is an internationally recognized sport discipline that demands physiological and psychological stress comparable to endurance sports. Sports medicine has begun to pay increased attention to chess due to its impact on the central nervous system and complex metabolic responses.

## Energy Consumption in Chess

Contrary to appearances, a performance chess player consumes an enormous amount of energy during a long game (which can last 4-6 hours).

**Energy consumption:** Studies indicate that a chess player can burn up to 6,000 calories in a single tournament day due to intense mental stress and increased heart rate. Studies show that a chess player can burn between 200-600 calories per game (comparable to an hour of tennis), and on intense tournament days, total consumption can significantly exceed the daily average. This increased consumption is due to mental stress, elevated heart rate, and high blood pressure.

**Cardiovascular response:** During critical moments of the game, heart rate can reach peaks of 150-180 bpm in elite players (according to measurements from professional tournaments). The average throughout a game is 80-130 bpm, with significant increases during decisive moments.

**Glycogen and oxygen:** The brain (which represents approximately 2% of body weight) consumes about 20% of the body's oxygen and glucose during intense intellectual effort, even at rest – this consumption remains relatively constant regardless of the level of mental activity.

## Physical Preparation for Chess Players

For a chess player, physical preparation is not aimed at developing muscle mass, but at supporting mental endurance, optimizing brain oxygenation, and preventing postural pain.

Here is an exercise plan recommended for "mind athletes":

### 1. Cardiovascular Training (Endurance)

The heart must be able to pump blood efficiently to the brain for several hours, even when the body is under stress.

- **Light running or swimming:** 30-40 minutes, 3 times a week. Maintaining a constant pace helps train the respiratory system.
- **Brisk walking:** If running is too intense, 5 km of brisk walking per day improves peripheral circulation and reduces cortisol levels (the stress hormone).

### 2. Postural Exercises (Preventing "Chess Player's Kyphosis")

Sitting hunched over the board for hours leads to back and neck pain, which distracts attention.

- **"Superman":** Lying on your stomach, simultaneously raise your arms and legs. Strengthens the erector spinae muscles.

![Superman Exercise](/images/blog/superman-exercise.webp)

- **Scapular retractions:** Squeezing the shoulder blades together (as if you wanted to hold a pencil between them). Corrects forward-rounded shoulders.
- **Plank:** 30-60 seconds. A strong "core" (abdomen and back) allows you to sit straight in a chair without muscular fatigue.

![Plank Exercise](/images/blog/plank-exercise.webp)

### 3. Eye Exercises (Visual Focus)

Eye fatigue is one of the main causes of loss of concentration.

- **The 20-20-20 rule:** Every 20 minutes (or after each intense calculation sequence), look at an object 20 feet (approximately 6 meters) away for 20 seconds.
- **Visual "figure eights":** Move your eyes drawing the figure 8 in the air, without moving your head, to relax the oculomotor muscles.

### 4. Breathing Techniques (Emotion Control)

During time pressure or when the opponent makes an unexpected move, adrenaline increases.

- **Breathing is very important** and the **Box Breathing** technique helps tremendously: Inhale for 4 seconds, hold for 4 seconds, exhale for 4 seconds, hold for 4 seconds. This "tricks" the nervous system into switching from the "fight or flight" state to a state of calm and analysis.

## Conclusion

Performance chess requires holistic preparation that includes both mental and physical training. By implementing a regular program of cardiovascular, postural, and breathing exercises, players can significantly improve their resistance to fatigue and ability to concentrate during long games.

---

## Bibliography

1. Troubat, N., Fargeas-Gluck, M. A., Tulppo, M., & Dugué, B. (2009). The stress of chess players as a model to study the effects of psychological stimuli on physiological responses. *European Journal of Applied Physiology*, 105(3), 343-349.
2. Raichle, M. E., & Gusnard, D. A. (2002). Appraising the brain's energy budget. *Proceedings of the National Academy of Sciences*, 99(16), 10237-10239.
3. Mergenthaler, P., Lindauer, U., Dienel, G. A., & Meisel, A. (2013). Sugar for the brain: the role of glucose in physiological and pathological brain function. *Trends in Neurosciences*, 36(10), 587-597.
4. Fuentes-García, J. P., et al. (2019). Differences Between High vs. Low Performance Chess Players in Heart Rate Variability During Chess Problems. *Frontiers in Psychology*, 10, 409.
5. Kumar, A. (2019). The grandmaster diet: How to lose weight while barely moving. ESPN.
6. Chovatiya, J. (2023). Physiological factors that can significantly impact your game. ChessBase.
7. Rodoplu, C., Arabacı, R., & Gorgulu, R. (2022). The Comparison of Heart Rate Variability and Energy Expenditure of Chess Players. *Baltic Journal of Health and Physical Activity*, 14(3).`,
    author: "Dr. Irina Tecioiu",
    authorImage: "/images/team/dr-irina-tecioiu.jpg",
    date: "February 20, 2026",
    category: "Health",
    readTime: "6 min",
  },
  {
    id: 1,
    title: "Why Chess Ratings Don't Mean What They Used To",
    excerpt: "An analysis of FIDE rating data from 2021-2025 reveals a deeply embedded fragmentation in the rating system. A 1900 in Hanoi carries competitive strength a 1900 in Vienna does not. Same number, different skill.",
    image: "images/blog/rating-revolution-cover.webp",
    content: `# Why Chess Ratings Don't Mean What They Used To
## The Rating Revolution

**By Vlad Ghiță, FIDE Instructor**

## Introduction

Research into FIDE rating data from 2021-2025 reveals "a deeply embedded fragmentation" in the rating system. These findings are summarized in the book "The Rating Revolution," which includes a foreword by GM Levon Aronian.

## A Relatable Scenario

Imagine: a 1900-rated player draws against a 1500-rated junior opponent, playing equally throughout. Despite the objectively correct result, the higher-rated player loses 8.4 Elo points. This is "no longer rare noise" – it's a repeatable pattern in the modern FIDE pool.

The core claim: **If a 1900 is not a 1900 everywhere, there is systemic rating arbitrage pushing some players down and lifting others up.**

## Elo's Original Promise

When FIDE adopted Arpad Elo's system in 1970, the inaugural 1971 rating list contained merely 592 players, all exceeding 2200, with Bobby Fischer topping the list at 2760. The system assumed rating quality remained consistent across locations.

The pool has since expanded dramatically. By December 2025, the list grew to 528,064 players—roughly three orders of magnitude larger. The transformation shifted chess from "an exclusive club to a mass-scale system," yet operating parameters remain calibrated for 1970s conditions.

## The Hidden Deflation Tax

The concept of a "deflation tax" represents systematic rating extraction from established players by undervalued newcomers. In isolated federations with limited cross-border play, mismatches accumulate and create measurable costs.

**Mechanism example:** A Spanish 1900 faces an Indian junior rated 1500 but playing near 1900 strength:
- Elo formula predicts 92% win probability for the 1900
- Actual result is 50-50 (equal players)
- The adult loses 8.4 points despite correct play

![Rating Extraction Chart](/images/blog/viz-extraction-wedge.png)

## Rating Changes by Age Cohort

![Rating Lag by Age Chart](/images/blog/viz-rating-lag.png)

Analysis of rating velocity across demographics reveals:

- **Under 18:** Clear rating gains; March 2024 reforms reduced entry undervaluation
- **Ages 19-34:** Near-zero average velocity masking internal polarization
- **Ages 35-49:** Slightly negative velocity; core adult demographic disadvantaged
- **Ages 50+:** Steepest velocity decline; this cohort "pays the largest share of system correction"

## When a 1900 Isn't a 1900 Everywhere

A critical finding: "In cross-border games, federation predicts performance better than rating."

Analysis of approximately 200,000 cross-border classical games from 2025 using a "recursive, travel-adjusted model" reveals significant disparities.

![Cross-Border Performance Map](/images/blog/viz-cbpi-map.png)

**Key findings by geography:**
- Vietnamese players: +101 Elo undervaluation
- Chinese players: +100 Elo undervaluation
- Uzbek players: +96 Elo undervaluation
- Swiss players: -64 Elo overvaluation
- Austrian players: -64 Elo overvaluation

**A 1900 in Hanoi carries competitive strength a 1900 in Vienna does not. Same number, different skill.**

## Serbia: A Quick Case Study

Serbian players provide a convergence corridor where external undervaluation gets corrected:
- Against Germans: -8 Elo gap
- Against Turkish players: -127 Elo gap
- Against Indians: -101 Elo gap
- Against Mongolians: -171 Elo gap

## Strategic Crossroads

The fundamental insight: "Modern chess is running a single global currency across partially disconnected local markets."

**Practical consequences:**
- Objectively correct draws can still cost rating due to expectation misalignment
- Adult cohorts subsidize rapid junior convergence
- Traveling players bridge rating islands
- Identical numbers represent meaningfully different competitive strength by location

The encouraging counterpoint: "These distortions are measurable. Measurable problems can be fixed with numbers."

## The Central Question

The article poses a structural question for the chess community: **Should a global rating aim to be historically stable or continuously recalibrated to reflect how the game actually evolves?**

## Conclusion

Rating "lag" is distinct from luck—it's measurable and fixable. Real-world tournament experiences are "the first signal that something structural is happening beneath the surface."

For more details, "The Rating Revolution" book explores solutions beyond diagnosis, with emphasis on recalibrating global ratings without abandoning Elo's foundational principles.

**Buy the book:** [vladchess.com/rating-revolution](https://vladchess.com/rating-revolution)`,
    author: "Vlad Ghiță",
    authorImage: "/images/team/vlad.jpg",
    date: "February 17, 2026",
    category: "The Rating Revolution",
    readTime: "10 min",
  },
  ],
};
