import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { about } from "@/data/about";
import { site } from "@/data/site";
import { isLocale, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "ro";
  const dict = getDictionary(locale);
  return {
    title: dict.about.title,
    description: t(about.intro, locale),
  };
}

export default async function AboutPage({
  params,
}: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <div className="bg-space-950">
      {/* Hero Section */}
      <section className="border-b border-gray-800 bg-gradient-to-b from-space-900 to-space-950 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <span className="nasa-eyebrow">{dict.about.eyebrow}</span>
          <h1 className="nasa-heading mt-4 max-w-3xl text-4xl text-white md:text-5xl">
            {dict.about.title}
          </h1>
        </div>
      </section>

      {/* Biography Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-12 lg:grid-cols-[300px_1fr]">
            {/* Profile Card */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="overflow-hidden rounded-lg border border-gray-800 bg-gradient-to-br from-nasa-blue/20 to-space-900">
                <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-blue-900/20 to-transparent">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-9xl font-bold text-nasa-blue/40">GD</span>
                  </div>
                </div>
                <div className="border-t border-gray-800 p-5">
                  <p className="text-xl font-bold text-white">{site.author}</p>
                  <p className="mt-1 text-sm text-blue-400">{dict.about.role}</p>
                  <div className="mt-4 space-y-2 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="10" r="3" />
                        <path d="M12 2a8 8 0 0 0-8 8c0 5 8 12 8 12s8-7 8-12a8 8 0 0 0-8-8z" />
                      </svg>
                      <span>{t(site.location, lang)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM8.5 7.5h7v9h-7v-9z"/>
                      </svg>
                      <a
                        href={site.social.orcid}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 hover:underline"
                      >
                        ORCID Profile
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                      <a
                        href={site.social.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 hover:underline"
                      >
                        YouTube Channel
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Biography Text */}
            <div>
              <p className="text-2xl font-semibold leading-relaxed text-white">
                {t(about.intro, lang)}
              </p>
              <div className="mt-8 space-y-6 text-lg leading-relaxed text-gray-300">
                {about.paragraphs.map((p, i) => (
                  <p key={i}>{t(p, lang)}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section className="border-t border-gray-800 bg-space-900 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="nasa-heading mb-12 text-center text-3xl text-white">
            Guiding Principles
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {about.principles.map((pr) => (
              <div
                key={pr.title.ro}
                className="rounded-lg border border-gray-800 bg-space-800 p-6 transition-colors hover:border-blue-900"
              >
                <h3 className="mb-3 text-xl font-bold text-blue-400">
                  {t(pr.title, lang)}
                </h3>
                <p className="leading-relaxed text-gray-400">
                  {t(pr.text, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Motto & CTA Section */}
      <section className="border-t border-gray-800 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <blockquote className="text-3xl font-semibold italic leading-relaxed text-white md:text-4xl">
            "{t(site.motto, lang)}"
          </blockquote>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="https://zenodo.org/communities/mathematical-decryption"
              target="_blank"
              rel="noopener noreferrer"
              className="nasa-button"
            >
              {dict.common.exploreWork}
            </a>
            <a
              href="/"
              className="nasa-button-secondary"
            >
              Back to Home
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
