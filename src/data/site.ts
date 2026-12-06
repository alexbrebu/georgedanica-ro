import type { Localized } from "@/i18n/config";

export const site = {
  author: "George Dănică",
  tagline: {
    ro: "Decriptări matematice",
    en: "Mathematical Decryption",
    fr: "Décryptages mathématiques",
  } satisfies Localized,
  motto: {
    ro: "Omul este știința timpurilor sale, de la origini în cele viitoare.",
    en: "Man is the science of his times, from the origins into those to come.",
    fr: "L'homme est la science de son temps, des origines vers celles à venir.",
  } satisfies Localized,
  description: {
    ro: "Cercetare în decriptări matematice — explorarea legilor matematice care guvernează universul, de la structuri cosmice la civilizații ante-terestre.",
    en: "Research in mathematical decryption — exploring the mathematical laws governing the universe, from cosmic structures to ante-terrestrial civilizations.",
    fr: "Recherche en décryptages mathématiques — exploration des lois mathématiques qui régissent l'univers, des structures cosmiques aux civilisations anté-terrestres.",
  } satisfies Localized,
  url: "https://georgedanica.ro",
  email: "georgedecriptarimatematice@gmail.com",
  emailTechnical: "georgedanicaofficial@gmail.com",
  phone: "+40 700 000 000",
  location: {
    ro: "România",
    en: "Romania",
    fr: "Roumanie",
  } satisfies Localized,
  social: {
    youtube: "https://www.youtube.com/@georgedanica7789",
    facebook: "#",
    orcid: "https://orcid.org/0009-0001-4627-9372",
  },
  zenodo: {
    cartea_danica: "https://zenodo.org/communities/cartea-danica",
    mathematical_decryption: "https://zenodo.org/communities/mathematical-decryption",
  },
  banking: {
    accountHolder: "George Dănică",
    iban: "RO00 BANK 0000 0000 0000 0000", // Replace with actual IBAN
    bankName: "Banca Comercială Română", // Replace with actual bank name
    swift: "RNCBROBU", // Replace with actual SWIFT code
    currency: "RON",
  },
} as const;
