export const locales = ["ro", "en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ro";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Text disponibil în toate limbile */
export type Localized = Record<Locale, string>;

/** Alege varianta din limba curentă */
export function t(value: Localized, locale: Locale): string {
  return value[locale];
}

/** Eticheta afișată pentru fiecare limbă în selectorul din header. */
export const localeNames: Record<Locale, string> = {
  ro: "Română",
  en: "English",
  fr: "Français",
};

/** Codul scurt afișat în comutatorul de limbă. */
export const localeShort: Record<Locale, string> = {
  ro: "RO",
  en: "EN",
  fr: "FR",
};

/** Atributul `lang` HTML pentru fiecare limbă. */
export const htmlLang: Record<Locale, string> = {
  ro: "ro-RO",
  en: "en",
  fr: "fr",
};
