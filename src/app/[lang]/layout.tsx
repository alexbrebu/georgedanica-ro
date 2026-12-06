import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { site } from "@/data/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { locales, isLocale, htmlLang, t } from "@/i18n/config";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "ro";
  const tagline = t(site.tagline, locale);
  const description = t(site.description, locale);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.author} — ${tagline}`,
      template: `%s · ${site.author}`,
    },
    description,
    keywords: [
      "George Dănică",
      "mathematical decryptions",
      "cosmology",
      "publications",
      "research",
      "universe",
      "ante-terrestrial civilizations",
      "tachyonic physics",
      "mathematical cosmology",
    ],
    authors: [{ name: site.author }],
    openGraph: {
      type: "website",
      url: site.url,
      title: `${site.author} — ${tagline}`,
      description,
      siteName: site.author,
    },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html
      lang={htmlLang[lang]}
      className={`${cormorant.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <Header locale={lang} />
        <main className="flex-1">{children}</main>
        <Footer locale={lang} />
      </body>
    </html>
  );
}
