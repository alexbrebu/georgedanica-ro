import { NextRequest, NextResponse } from "next/server";
import { locales, defaultLocale } from "@/i18n/config";

/**
 * Adaugă prefixul de limbă în URL dacă lipsește.
 * /about  ->  /ro/about  (sau limba preferată de browser)
 *
 * În Next.js 16 convenția `middleware` a fost redenumită `proxy`.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (hasLocale) return NextResponse.next();

  // Detectează limba din header-ul Accept-Language
  const accept = request.headers.get("accept-language")?.toLowerCase() ?? "";
  const preferred =
    locales.find((l) => accept.startsWith(l)) ??
    locales.find((l) => accept.includes(l)) ??
    defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferred}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Exclude fișiere statice, API și interne Next.js
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
