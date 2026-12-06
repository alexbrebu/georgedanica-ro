import type { Book } from "@/data/books";
import { t, type Locale } from "@/i18n/config";

/**
 * Copertă generativă — un obiect vizual în locul unei imagini reale.
 * Se poate înlocui ușor cu <Image> când există coperțile fotografiate.
 */
export function BookCover({
  book,
  locale,
  className = "",
}: {
  book: Book;
  locale: Locale;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[3/4] overflow-hidden rounded-lg shadow-card ${className}`}
      style={{
        background: `linear-gradient(150deg, ${book.cover.from}, ${book.cover.to})`,
      }}
    >
      {/* stele fine pe copertă */}
      <div className="starfield absolute inset-0 opacity-60" />
      {/* aură radială */}
      <div
        className="absolute -right-8 -top-8 h-32 w-32 rounded-full blur-2xl"
        style={{ background: "rgba(245, 227, 168, 0.25)" }}
      />
      {/* simbol matematic mare */}
      <span className="absolute inset-0 flex items-center justify-center font-serif text-[7rem] text-white/10 select-none">
        {book.cover.symbol}
      </span>

      {/* text pe copertă */}
      <div className="absolute inset-0 flex flex-col justify-between p-5">
        <div className="flex items-center justify-between">
          {book.volume && (
            <span className="text-[10px] uppercase tracking-[0.2em] text-azure-300/90">
              {t(book.volume, locale)}
            </span>
          )}
          <span className="font-serif text-lg text-azure-300">
            {book.cover.symbol}
          </span>
        </div>
        <div>
          <div className="mb-2 h-px w-10 bg-azure-400/70" />
          <h3 className="font-serif text-2xl font-semibold leading-tight text-white drop-shadow">
            {t(book.title, locale)}
          </h3>
          {book.year && (
            <p className="mt-1 text-xs text-white/60">{book.year}</p>
          )}
        </div>
      </div>

      {/* reflexie sticloasă */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/10" />
    </div>
  );
}
