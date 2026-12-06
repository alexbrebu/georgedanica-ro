import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { videos } from "@/data/videos";
import { site } from "@/data/site";
import { isLocale, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/video">): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "ro";
  const dict = getDictionary(locale);
  return {
    title: dict.video.title,
    description: dict.video.intro,
  };
}

export default async function VideoPage({
  params,
}: PageProps<"/[lang]/video">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <div className="bg-space-950">
      {/* Hero Section */}
      <section className="border-b border-gray-800 bg-gradient-to-b from-space-900 to-space-950 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-3xl">
            <span className="nasa-eyebrow">{dict.video.eyebrow}</span>
            <h1 className="nasa-heading mt-4 text-4xl text-white md:text-5xl">
              {dict.video.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-300">
              {dict.video.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Video Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="nasa-heading text-2xl text-white md:text-3xl">
                Video Archive
              </h2>
              <p className="mt-3 text-gray-400">
                Discussions and explanations of mathematical concepts and research findings
              </p>
            </div>
            <a
              href={site.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300 md:flex"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              View Channel →
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <div key={video.id} className="nasa-card group overflow-hidden rounded-lg">
                <div className="relative aspect-video overflow-hidden bg-black">
                  {video.youtubeId ? (
                    <iframe
                      className="absolute inset-0 h-full w-full"
                      src={`https://www.youtube.com/embed/${video.youtubeId}`}
                      title={t(video.title, lang)}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-900/10 to-transparent">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-blue-500/40 text-blue-400 transition-transform group-hover:scale-110">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <span className="mt-4 text-xs uppercase tracking-widest text-gray-500">
                        {dict.common.soon}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-white group-hover:text-blue-400">
                    {t(video.title, lang)}
                  </h3>
                  <p className="mt-2 text-sm text-gray-400">
                    {t(video.description, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-gray-800 bg-space-900 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="nasa-heading text-3xl text-white">
            Subscribe for More
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-300">
            Follow our YouTube channel for the latest videos on mathematical decryption and cosmology research.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={site.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="nasa-button inline-flex items-center gap-2"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Subscribe on YouTube
            </a>
            <a
              href="https://zenodo.org/communities/mathematical-decryption"
              target="_blank"
              rel="noopener noreferrer"
              className="nasa-button-secondary"
            >
              View Publications
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
