import type { Localized } from "@/i18n/config";

export type Book = {
  slug: string;
  title: Localized;
  volume?: Localized;
  year?: string;
  tagline: Localized;
  description: Localized;
  themes: Localized[];
  /** Rezumat pe capitole — afișat pe pagina cărții dacă este prezent */
  chapters?: { title: Localized; text: Localized }[];
  /** Culoarea de accent a coperții — gradient cosmic */
  cover: {
    from: string;
    to: string;
    symbol: string; // glifă/simbol matematic afișat pe copertă
  };
  /** Link extern către descărcare/librărie sau „” dacă nu e încă disponibil */
  buyUrl?: string;
  available: boolean;
};

/**
 * Catalogul cărților lui George Dănică.
 * Datele au fost extrase de pe pagina de referințe a site-ului original
 * (georgedecriptarimatematice.webnode.ro/references/) — 03.05.2022.
 * Linkurile duc către fișierele de descărcare.
 */
export const books: Book[] = [
  {
    slug: "universul-trigonometric",
    title: {
      ro: "Universul trigonometric",
      en: "The Trigonometric Universe",
      fr: "L'Univers trigonométrique",
    },
    volume: {
      ro: "Cosmos matematic · partea a II-a",
      en: "Mathematical Cosmos · Part II",
      fr: "Cosmos mathématique · partie II",
    },
    year: "2024",
    tagline: {
      ro: "Cosmosul sferic, universul lenticular și cele 10 reciclări ale lumii.",
      en: "The spherical cosmos, the lenticular universe and the 10 recyclings of the world.",
      fr: "Le cosmos sphérique, l'univers lenticulaire et les 10 recyclages du monde.",
    },
    description: {
      ro: "O viziune în care universul nu s-a născut dintr-o explozie și nu e opera unui zeu, ci este matematic prin însăși natura sa — numerele îi guvernează energiile, materia și timpul. La început a fost energia neagră, invizibilă; din ea s-a închegat, sferic, doar o mică parte luminoasă — stelele și galaxiile pe care le vedem. Forma originară, perfectă, este cosmosul sferic; în timp, sfera se turtește și se alungește, devenind universul ovaloid, apoi lenticular. Totul se petrece în 10 reciclări succesive, ca 10 ere ale lumii — acum ne aflăm în a 5-a. Cheia care leagă totul este semnalul cosmic 6EQUJ5.",
      en: "A vision in which the universe was not born from an explosion, nor is it the work of a god, but is mathematical by its very nature — numbers govern its energies, its matter and its time. In the beginning there was black energy, invisible; out of it only a small luminous part condensed spherically — the stars and galaxies we see. The original, perfect form is the spherical cosmos; over time, the sphere flattens and elongates, becoming the ovaloid, then lenticular universe. All of this unfolds across 10 successive recyclings, like 10 eras of the world — we are now in the 5th. The key that binds it all together is the cosmic signal 6EQUJ5.",
      fr: "Une vision dans laquelle l'univers n'est pas né d'une explosion et n'est pas l'œuvre d'un dieu, mais est mathématique par sa nature même — les nombres gouvernent ses énergies, sa matière et son temps. Au commencement était l'énergie noire, invisible ; c'est d'elle que s'est condensée, de façon sphérique, une petite partie lumineuse — les étoiles et les galaxies que nous voyons. La forme originelle, parfaite, est le cosmos sphérique ; avec le temps, la sphère s'aplatit et s'allonge, devenant l'univers ovaloïde, puis lenticulaire. Tout cela se déroule à travers 10 recyclages successifs, comme 10 ères du monde — nous sommes maintenant dans le 5ème. La clé qui relie le tout est le signal cosmique 6EQUJ5.",
    },
    themes: [
      { ro: "Cosmos și univers", en: "Cosmos and universe", fr: "Cosmos et univers" },
      { ro: "Cele 10 reciclări", en: "The 10 recyclings", fr: "Les 10 recyclages" },
      { ro: "6EQUJ5", en: "6EQUJ5", fr: "6EQUJ5" },
    ],
    chapters: [
      {
        title: {
          ro: "Introducere — Cum a apărut cosmosul?",
          en: "Introduction — How did the cosmos arise?",
          fr: "Introduction — Comment le cosmos est-il apparu ?",
        },
        text: {
          ro: "Lucrarea respinge cele două modele consacrate — creaționist și Big Bang — și propune un al treilea: modelul matematic. O explozie distruge, nu creează; iar cosmosul nu e invenția unui zeu, ci o realitate guvernată de numere. Originea nu este „Big Bang”, ci „Wow-An” — trecerea din întunericul invizibil în lumina vizibilă, legată de semnalul cosmic 6EQUJ5.",
          en: "The work rejects the two established models — creationist and Big Bang — and proposes a third: the mathematical model. An explosion destroys, it does not create; and the cosmos is not the invention of a god, but a reality governed by numbers. The origin is not “Big Bang” but “Wow-An” — the passage from invisible darkness into visible light, tied to the cosmic signal 6EQUJ5.",
          fr: "L'ouvrage rejette les deux modèles établis — créationniste et Big Bang — et en propose un troisième : le modèle mathématique. Une explosion détruit, elle ne crée pas ; et le cosmos n'est pas l'invention d'un dieu, mais une réalité gouvernée par les nombres. L'origine n'est pas le « Big Bang » mais le « Wow-An » — le passage de l'obscurité invisible à la lumière visible, lié au signal cosmique 6EQUJ5.",
        },
      },
      {
        title: {
          ro: "Cap. 1 — Aritmetica numerelor matematice",
          en: "Ch. 1 — Arithmetic of mathematical numbers",
          fr: "Ch. 1 — Arithmétique des nombres mathématiques",
        },
        text: {
          ro: "Doar finitul (+10) poate fi „citit” matematic; infinitul, nefiind număr, rămâne necognoscibil. Se introduc „numerele negre invizibile”, expresia energiei negre.",
          en: "Only the finite (+10) can be “read” mathematically; infinity, not being a number, remains unknowable. The “invisible black numbers” are introduced, the expression of black energy.",
          fr: "Seul le fini (+10) peut être « lu » mathématiquement ; l'infini, n'étant pas un nombre, reste inconnaissable. On introduit les « nombres noirs invisibles », l'expression de l'énergie noire.",
        },
      },
      {
        title: {
          ro: "Cap. 2 — Geometria sferelor spațiale cosmice",
          en: "Ch. 2 — Geometry of cosmic spatial spheres",
          fr: "Ch. 2 — Géométrie des sphères spatiales cosmiques",
        },
        text: {
          ro: "Din energia neagră (100%) se coagulează sferic doar ~1% energie luminoasă; 99% rămâne energie neagră. Dovezi de astronomie străveche (sferele din Costa Rica) și unitatea „cotul = cod = codex”.",
          en: "Out of black energy (100%) only ~1% luminous energy condenses spherically; 99% remains black energy. Evidence of ancient astronomy (the Costa Rica spheres) and the unit “elbow = code = codex”.",
          fr: "De l'énergie noire (100 %) ne se condense sphériquement qu'environ 1 % d'énergie lumineuse ; 99 % reste énergie noire. Des preuves d'astronomie ancienne (les sphères du Costa Rica) et l'unité « coude = code = codex ».",
        },
      },
      {
        title: {
          ro: "Cap. 3 — Trigonometria constelațiilor",
          en: "Ch. 3 — Trigonometry of constellations",
          fr: "Ch. 3 — Trigonométrie des constellations",
        },
        text: {
          ro: "Distincția cosmos sferic (ordinea originară) vs. universum ovaloid/lenticular (forma manifestată). Cu fiecare reciclare dispar constelații și elemente chimice.",
          en: "The distinction between the spherical cosmos (the original order) and the ovaloid/lenticular universum (the manifested form). With each recycling, constellations and chemical elements disappear.",
          fr: "La distinction entre le cosmos sphérique (l'ordre originel) et l'universum ovaloïde/lenticulaire (la forme manifestée). À chaque recyclage, des constellations et des éléments chimiques disparaissent.",
        },
      },
      {
        title: {
          ro: "Cap. 4 — Algebra: probabilitatea cosmosului",
          en: "Ch. 4 — Algebra: the probability of the cosmos",
          fr: "Ch. 4 — Algèbre : la probabilité du cosmos",
        },
        text: {
          ro: "Demonstrația prin √10 = 2,1544…: rădăcini succesive care converg spre 1, fiecare pas fiind o reciclare.",
          en: "The demonstration through √10 = 2.1544…: successive roots converging toward 1, each step being a recycling.",
          fr: "La démonstration par √10 = 2,1544… : des racines successives convergeant vers 1, chaque étape étant un recyclage.",
        },
      },
      {
        title: {
          ro: "Cap. 5 — Probabilistica ciclicității zecimale",
          en: "Ch. 5 — Probabilistics of decimal cyclicity",
          fr: "Ch. 5 — Probabilistique de la cyclicité décimale",
        },
        text: {
          ro: "Rădăcini de ordin superior din 13.864.000.000 „cosmosuri similare”, marcând reciclările 1→11 și conservarea finală. Concluzie: numerele guvernează întregul cosmos, toate energiile, toată materia, tot timpul, toate cele 10 reciclări.",
          en: "Higher-order roots of 13,864,000,000 “similar cosmoses”, marking recyclings 1→11 and the final conservation. Conclusion: numbers govern the entire cosmos, all energies, all matter, all time, all 10 recyclings.",
          fr: "Des racines d'ordre supérieur de 13 864 000 000 « cosmos similaires », marquant les recyclages 1→11 et la conservation finale. Conclusion : les nombres gouvernent tout le cosmos, toutes les énergies, toute la matière, tout le temps, tous les 10 recyclages.",
        },
      },
    ],
    cover: { from: "#0a0a2e", to: "#6d28d9", symbol: "√10" },
    available: true,
  },
  {
    slug: "artefacte-civilizatiilor-ante-terestre",
    title: {
      ro: "Artefacte ale civilizațiilor ante-terestre",
      en: "Artifacts of Ante-Terrestrial Civilizations",
      fr: "Artefacts des civilisations anté-terrestres",
    },
    year: "2022",
    tagline: {
      ro: "O dovadă matematică a civilizațiilor care au precedat lumea noastră.",
      en: "A mathematical proof of the civilizations that preceded our world.",
      fr: "Une preuve mathématique des civilisations qui ont précédé notre monde.",
    },
    description: {
      ro: "Cartea prezintă matematic existența temporală a civilizațiilor ante-terestre — culturi care au existat pe Pământ înaintea civilizațiilor terestre cunoscute, lăsând în urmă artefacte fără legătură cu cele apărute mai târziu. O decriptare a urmelor pe care timpul le-a păstrat dincolo de istoria scrisă.",
      en: "This book mathematically presents the temporal existence of ante-terrestrial civilizations — cultures that existed on Earth before the known terrestrial civilizations, leaving behind artifacts with no connection to those that appeared later. A decryption of the traces that time has preserved beyond written history.",
      fr: "Le livre présente mathématiquement l'existence temporelle des civilisations anté-terrestres — des cultures qui ont existé sur Terre avant les civilisations terrestres connues, laissant derrière elles des artefacts sans lien avec ceux apparus plus tard. Un décryptage des traces que le temps a préservées au-delà de l'histoire écrite.",
    },
    themes: [
      {
        ro: "Civilizații străvechi",
        en: "Ancient civilizations",
        fr: "Civilisations anciennes",
      },
      { ro: "Arheologie", en: "Archaeology", fr: "Archéologie" },
      {
        ro: "Decriptare matematică",
        en: "Mathematical decryption",
        fr: "Décryptage mathématique",
      },
    ],
    cover: { from: "#061029", to: "#1d4ed8", symbol: "∞" },
    buyUrl:
      "https://mega.nz/file/0m4hxTjA#r4kiGhu2kA7_oSuNOpGpD_a6zayWJNgvQnc4KaHD3ug",
    available: true,
  },
  {
    slug: "antologia-drumului-de-fier",
    title: {
      ro: "Antologia Drumului de fier din Argeș-Olt-Vâlcea-Muscel",
      en: "Anthology of the Railway of Argeș-Olt-Vâlcea-Muscel",
      fr: "Anthologie du chemin de fer d'Argeș-Olt-Vâlcea-Muscel",
    },
    year: "2022",
    tagline: {
      ro: "Istoria și geometria căilor ferate dintre patru ținuturi.",
      en: "The history and geometry of the railways across four regions.",
      fr: "L'histoire et la géométrie des voies ferrées entre quatre contrées.",
    },
    description: {
      ro: "O antologie dedicată infrastructurii feroviare din Argeș, Olt, Vâlcea și Muscel: cum au fost gândite zonele de siguranță ale căii ferate, gardurile de protecție și porțile monumentale care le-au însoțit. O privire documentată asupra unei rețele care a legat oamenii și locurile.",
      en: "An anthology dedicated to the railway infrastructure of Argeș, Olt, Vâlcea and Muscel: how the safety zones of the railway were conceived, the protective fences and the monumental gates that accompanied them. A documented look at a network that connected people and places.",
      fr: "Une anthologie consacrée à l'infrastructure ferroviaire d'Argeș, Olt, Vâlcea et Muscel : comment ont été conçues les zones de sécurité de la voie ferrée, les clôtures de protection et les portails monumentaux qui les accompagnaient. Un regard documenté sur un réseau qui a relié les hommes et les lieux.",
    },
    themes: [
      {
        ro: "Istorie feroviară",
        en: "Railway history",
        fr: "Histoire ferroviaire",
      },
      { ro: "Patrimoniu", en: "Heritage", fr: "Patrimoine" },
      {
        ro: "Argeș-Olt-Vâlcea-Muscel",
        en: "Argeș-Olt-Vâlcea-Muscel",
        fr: "Argeș-Olt-Vâlcea-Muscel",
      },
    ],
    cover: { from: "#030718", to: "#38bdf8", symbol: "≈" },
    buyUrl:
      "https://mega.nz/file/tuQGVYJY#iovM8rrlwzXBIFI2aPxHiMqaZOmYRP3KtVd9MbYecvA",
    available: true,
  },
  {
    slug: "calcul-tabel-pascalii",
    title: {
      ro: "Calculul tabelei pascaliei și al altor sărbători religioase",
      en: "The Calculation of the Paschal Table and Other Religious Feasts",
      fr: "Le calcul du comput pascal et des autres fêtes religieuses",
    },
    volume: {
      ro: "Coduri · Echilibre · Extreme",
      en: "Codes · Balances · Extremes",
      fr: "Codes · Équilibres · Extrêmes",
    },
    year: "2022",
    tagline: {
      ro: "Codurile ascunse din spatele calendarului sărbătorilor.",
      en: "The hidden codes behind the calendar of feasts.",
      fr: "Les codes cachés derrière le calendrier des fêtes.",
    },
    description: {
      ro: "Sub deviza „Coduri — Echilibre — Extreme”, cartea decriptează calculul pascaliei și al celorlalte sărbători religioase, punându-l în legătură cu structuri mai vechi. Pornind de la cele 97 de structuri piramidale identificate de egiptologi, concentrate într-o fâșie de circa 40 km lângă vechiul Memphis, autorul caută echilibrele și extremele care leagă timpul sacru de geometria monumentelor.",
      en: "Under the motto “Codes — Balances — Extremes”, the book decrypts the calculation of the Paschal table and the other religious feasts, connecting it to older structures. Starting from the 97 pyramidal structures identified by Egyptologists, concentrated in a band of about 40 km near ancient Memphis, the author seeks the balances and extremes that link sacred time to the geometry of the monuments.",
      fr: "Sous la devise « Codes — Équilibres — Extrêmes », le livre décrypte le calcul du comput pascal et des autres fêtes religieuses, en le reliant à des structures plus anciennes. Partant des 97 structures pyramidales identifiées par les égyptologues, concentrées dans une bande d'environ 40 km près de l'antique Memphis, l'auteur cherche les équilibres et les extrêmes qui relient le temps sacré à la géométrie des monuments.",
    },
    themes: [
      { ro: "Pascalie", en: "Paschal table", fr: "Comput pascal" },
      { ro: "Piramide", en: "Pyramids", fr: "Pyramides" },
      {
        ro: "Coduri și echilibre",
        en: "Codes and balances",
        fr: "Codes et équilibres",
      },
    ],
    cover: { from: "#0a1c47", to: "#0ea5e9", symbol: "Σ" },
    buyUrl:
      "https://mega.nz/file/p6gHUA4Y#gyt473HIW_2xy5_y9BE4P0o8ECGjpQtshlu93k9j2LM",
    available: true,
  },
  {
    slug: "calendarele-terestre-vol-1",
    title: {
      ro: "Calendarele terestre",
      en: "The Terrestrial Calendars",
      fr: "Les calendriers terrestres",
    },
    volume: { ro: "Volumul I", en: "Volume I", fr: "Volume I" },
    year: "2022",
    tagline: {
      ro: "Ecuația timpului și cei o mie de ani ai oamenilor de la origini.",
      en: "The equation of time and the thousand years of the people of the origins.",
      fr: "L'équation du temps et les mille ans des hommes des origines.",
    },
    description: {
      ro: "Primul volum al Calendarelor terestre explorează ecuația timpului care arată cum oamenii primordiali au putut trăi o mie de ani terestri. Autorul propune o citire științifică, nu de credință, a acestei durate — o decriptare matematică a modului în care se măsura viața la începuturile lumii.",
      en: "The first volume of the Terrestrial Calendars explores the equation of time that shows how primordial humans could live a thousand terrestrial years. The author proposes a scientific reading, not one of faith, of this duration — a mathematical decryption of how life was measured at the beginnings of the world.",
      fr: "Le premier volume des Calendriers terrestres explore l'équation du temps qui montre comment les hommes primordiaux ont pu vivre mille ans terrestres. L'auteur propose une lecture scientifique, et non de foi, de cette durée — un décryptage mathématique de la manière dont on mesurait la vie aux commencements du monde.",
    },
    themes: [
      { ro: "Calendar", en: "Calendar", fr: "Calendrier" },
      {
        ro: "Ecuația timpului",
        en: "Equation of time",
        fr: "Équation du temps",
      },
      { ro: "Origini", en: "Origins", fr: "Origines" },
    ],
    cover: { from: "#061029", to: "#3b82f6", symbol: "∆" },
    buyUrl:
      "https://mega.nz/file/d6owETAR#at3o6KNVyF0immLk2wSRM6p68rOcf0L0QwyZJrcCjv8",
    available: true,
  },
];

export function getBook(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug);
}
