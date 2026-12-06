import { lang } from "next/root-params";
import { Button } from "@/components/ui";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";

export default async function NotFound() {
  const raw = await lang();
  const locale = isLocale(raw ?? "") ? (raw as "ro" | "en" | "fr") : "ro";
  const dict = getDictionary(locale);

  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-5 text-center">
      <div className="starfield absolute inset-0 opacity-60" />
      <div className="relative">
        <p className="font-serif text-8xl text-gold-gradient">404</p>
        <h1 className="mt-4 font-serif text-3xl text-ink-50">
          {dict.notFound.title}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-ink-400">
          {dict.notFound.text}
        </p>
        <div className="mt-8 flex justify-center">
          <Button href={localePath(locale, "/")}>{dict.notFound.home}</Button>
        </div>
      </div>
    </section>
  );
}
