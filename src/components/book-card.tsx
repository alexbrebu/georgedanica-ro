import Link from "next/link";
import type { Book } from "@/data/books";
import { BookCover } from "@/components/book-cover";
import { t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";

export function BookCard({ book, locale }: { book: Book; locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <Link
      href={localePath(locale, `/publications/${book.slug}`)}
      className="group flex flex-col rounded-2xl border border-white/5 bg-white/[0.02] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-azure-500/30 hover:bg-white/[0.04]"
    >
      <div className="relative">
        <BookCover book={book} locale={locale} className="transition-transform duration-500 group-hover:scale-[1.02]" />
        {!book.available && (
          <span className="absolute right-3 top-3 rounded-full bg-cosmos-950/80 px-3 py-1 text-[10px] uppercase tracking-widest text-azure-400 backdrop-blur">
            {dict.common.soon}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="font-serif text-xl font-semibold text-ink-50 transition-colors group-hover:text-azure-300">
          {t(book.title, locale)}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-400 line-clamp-2">
          {t(book.tagline, locale)}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm text-azure-500 opacity-0 transition-opacity group-hover:opacity-100">
          {dict.common.readMore}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
