import type { Locale } from "./config";

/**
 * Prefixează o cale internă cu limba curentă.
 * localePath("ro", "/publications") -> "/ro/publications"
 * localePath("fr", "/")      -> "/fr"
 */
export function localePath(locale: Locale, path: string): string {
  if (path === "/") return `/${locale}`;
  return `/${locale}${path.startsWith("/") ? path : `/${path}`}`;
}
