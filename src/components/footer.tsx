import Link from "next/link";
import { site } from "@/data/site";
import { t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  const nav = [
    { href: "/", label: dict.nav.home },
    { href: "/about", label: dict.nav.about },
    { href: "/publications", label: dict.nav.publications },
    { href: "/video", label: dict.nav.multimedia },
    { href: "/support", label: dict.nav.support },
    { href: "/contact", label: dict.nav.contact },
  ];

  return (
    <footer className="relative mt-24 border-t border-gray-800 bg-space-900">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-nasa-blue">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.5" />
                  <path
                    d="M8 12h8M12 8v8"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle cx="12" cy="12" r="1.5" fill="white" />
                </svg>
              </div>
              <span className="text-sm font-bold uppercase tracking-wide text-white">
                {site.author}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-gray-400">
              {t(site.motto, locale)}
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-300">
              {dict.footer.nav}
            </h3>
            <ul className="space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localePath(locale, item.href)}
                    className="text-sm text-gray-400 transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-300">
              {dict.footer.resources}
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://zenodo.org/communities/mathematical-decryption"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 transition-colors hover:text-white hover:underline"
                >
                  {dict.footer.publicationRepository}
                </a>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/video")}
                  className="text-sm text-gray-400 transition-colors hover:text-white hover:underline"
                >
                  {dict.footer.videoArchive}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/support")}
                  className="text-sm text-gray-400 transition-colors hover:text-white hover:underline"
                >
                  Support the Research
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-300">
              {dict.footer.contact}
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-sm text-gray-400 transition-colors hover:text-white hover:underline"
                >
                  {site.email}
                </a>
              </li>
              <li className="text-sm text-gray-500">
                {t(site.location, locale)}
              </li>
              <li>
                <a
                  href={site.social.orcid}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white hover:underline"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM8.5 7.5h7v9h-7v-9z"/>
                  </svg>
                  ORCID
                </a>
              </li>
            </ul>

            {/* Social Media */}
            <div className="mt-6">
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-300">
                {dict.footer.follow}
              </h4>
              <div className="flex gap-3">
                <SocialLink href={site.social.youtube} label="YouTube" icon="youtube" />
                <SocialLink href="#" label="Facebook" icon="facebook" />
                <SocialLink href="#" label="Twitter" icon="twitter" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-gray-800 pt-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-4 text-xs text-gray-500">
              <Link
                href={localePath(locale, "/contact")}
                className="hover:text-gray-300 hover:underline"
              >
                Contact
              </Link>
              <span>•</span>
              <a href="#" className="hover:text-gray-300 hover:underline">
                Privacy Policy
              </a>
              <span>•</span>
              <a href="#" className="hover:text-gray-300 hover:underline">
                Accessibility
              </a>
              <span>•</span>
              <a href="#" className="hover:text-gray-300 hover:underline">
                Terms of Use
              </a>
            </div>
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} {site.author}. All rights reserved.
            </p>
          </div>
          <p className="mt-4 text-xs italic text-gray-600">
            Last Updated: {new Date().toLocaleDateString(locale, {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-full bg-space-700 text-gray-400 transition-colors hover:bg-blue-900 hover:text-white"
    >
      {icon === "facebook" && <FacebookIcon />}
      {icon === "twitter" && <TwitterIcon />}
      {icon === "youtube" && <YouTubeIcon />}
    </a>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}
