import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { ContactForm } from "@/components/contact-form";
import { isLocale, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "ro";
  const dict = getDictionary(locale);
  return {
    title: dict.contact.title,
    description: dict.contact.intro,
  };
}

export default async function ContactPage({
  params,
}: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <div className="bg-space-950">
      {/* Hero Section */}
      <section className="border-b border-gray-800 bg-gradient-to-b from-space-900 to-space-950 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-3xl">
            <span className="nasa-eyebrow">{dict.contact.eyebrow}</span>
            <h1 className="nasa-heading mt-4 text-4xl text-white md:text-5xl">
              {dict.contact.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-300">
              {dict.contact.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Info */}
            <div>
              <h2 className="nasa-heading mb-8 text-2xl text-white">
                Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4 rounded-lg border border-gray-800 bg-space-900 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-nasa-blue/20 text-blue-400">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 6h16v12H4z" />
                      <path d="M4 7l8 6 8-6" />
                    </svg>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                      {dict.contact.email}
                    </p>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-lg text-white transition-colors hover:text-blue-400"
                    >
                      {site.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-lg border border-gray-800 bg-space-900 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-nasa-blue/20 text-blue-400">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="10" r="3" />
                      <path d="M12 2a8 8 0 0 0-8 8c0 5 8 12 8 12s8-7 8-12a8 8 0 0 0-8-8z" />
                    </svg>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                      {dict.contact.location}
                    </p>
                    <p className="text-lg text-white">{t(site.location, lang)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-lg border border-gray-800 bg-space-900 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-nasa-blue/20 text-blue-400">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM8.5 7.5h7v9h-7v-9z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                      ORCID
                    </p>
                    <a
                      href={site.social.orcid}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg text-white transition-colors hover:text-blue-400"
                    >
                      0009-0001-4627-9372
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="mt-12">
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-400">
                  Quick Links
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="https://zenodo.org/communities/mathematical-decryption"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 transition-colors hover:text-white hover:underline"
                    >
                      → Publication Repository
                    </a>
                  </li>
                  <li>
                    <a
                      href="/video"
                      className="text-gray-300 transition-colors hover:text-white hover:underline"
                    >
                      → Video Archive
                    </a>
                  </li>
                  <li>
                    <a
                      href="/"
                      className="text-gray-300 transition-colors hover:text-white hover:underline"
                    >
                      → Back to Homepage
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-lg border border-gray-800 bg-space-900 p-6 lg:p-8">
              <h2 className="nasa-heading mb-6 text-2xl text-white">
                Send a Message
              </h2>
              <ContactForm locale={lang} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
