import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { books, getBook } from "@/data/books";
import { BookCover } from "@/components/book-cover";
import { Button, StarDivider } from "@/components/ui";
import { locales, isLocale, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    books.map((b) => ({ lang, slug: b.slug }))
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/publications/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = isLocale(lang) ? lang : "ro";
  const book = getBook(slug);
  if (!book) return { title: "404" };
  return {
    title: t(book.title, locale),
    description: t(book.tagline, locale),
  };
}

export default async function BookPage({
  params,
}: PageProps<"/[lang]/publications/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const book = getBook(slug);
  if (!book) notFound();
  const dict = getDictionary(lang);

  const others = books.filter((b) => b.slug !== book.slug).slice(0, 3);

  return (
    <div className="relative">
      <div className="starfield absolute inset-x-0 top-0 h-96 opacity-40" />

      <article className="relative mx-auto max-w-5xl px-5 py-16">
        <Link
          href={localePath(lang, "/publications")}
          className="inline-flex items-center gap-2 text-sm text-ink-400 transition-colors hover:text-azure-400"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {dict.common.backToBooks}
        </Link>

        <div className="mt-8 grid gap-10 md:grid-cols-[320px_1fr] md:gap-14">
          <div className="mx-auto w-full max-w-[320px]">
            <div className="sticky top-28">
              <BookCover book={book} locale={lang} />
            </div>
          </div>

          <div>
            {book.volume && (
              <span className="text-xs uppercase tracking-[0.3em] text-azure-500">
                {t(book.volume, lang)}
                {book.year && ` · ${book.year}`}
              </span>
            )}
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-ink-50 sm:text-5xl">
              {t(book.title, lang)}
            </h1>
            <p className="mt-4 font-serif text-xl italic text-azure-300">
              {t(book.tagline, lang)}
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {book.themes.map((theme) => (
                <span
                  key={theme.ro}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-ink-300"
                >
                  {t(theme, lang)}
                </span>
              ))}
            </div>

            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-200">
              <p>{t(book.description, lang)}</p>
            </div>

            {book.chapters && (
              <div className="mt-12 space-y-6 border-t border-white/5 pt-8">
                {book.chapters.map((ch) => (
                  <div key={ch.title.ro}>
                    <h2 className="font-serif text-xl text-azure-300">
                      {t(ch.title, lang)}
                    </h2>
                    <p className="mt-2 text-base leading-relaxed text-ink-300">
                      {t(ch.text, lang)}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-10">
              {book.available ? (
                book.buyUrl ? (
                  <Button href={book.buyUrl} target="_blank" rel="noopener noreferrer">
                    {dict.common.download}
                  </Button>
                ) : (
                  <Button href={localePath(lang, "/contact")}>
                    {dict.common.requestBook}
                  </Button>
                )
              ) : (
                <div className="inline-flex items-center gap-3 rounded-full border border-azure-500/30 px-5 py-3 text-sm text-azure-300">
                  <span className="h-2 w-2 rounded-full bg-azure-500" />
                  {dict.common.soon}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ALTE CĂRȚI */}
        <section className="mt-24">
          <StarDivider className="mb-12" />
          <h2 className="mb-8 font-serif text-2xl text-ink-50">
            {dict.common.continueJourney}
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {others.map((b) => (
              <Link
                key={b.slug}
                href={localePath(lang, `/publications/${b.slug}`)}
                className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-4 transition-colors hover:border-azure-500/30"
              >
                <div className="w-16 shrink-0">
                  <BookCover book={b} locale={lang} />
                </div>
                <div>
                  <p className="font-serif text-lg leading-tight text-ink-50 transition-colors group-hover:text-azure-300">
                    {t(b.title, lang)}
                  </p>
                  <p className="mt-1 text-xs text-ink-500">
                    {b.volume ? t(b.volume, lang) : ""}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
