"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/data/site";
import {
  locales,
  isLocale,
  localeShort,
  localeNames,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dict = getDictionary(locale);

  const nav = [
    { href: "#hero", label: dict.nav.home },
    { href: "#about", label: dict.nav.about },
    { href: "#publications", label: dict.nav.publications },
    { href: "#video", label: dict.nav.multimedia },
    { href: "#support", label: dict.nav.support },
    { href: "#contact", label: dict.nav.contact },
  ];

  const stripped = (() => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length && isLocale(segments[0])) segments.shift();
    return "/" + segments.join("/");
  })();

  const isActive = (href: string) =>
    href === "/" ? stripped === "/" : stripped.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-800 bg-space-900/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-3">
          <Link
            href={localePath(locale, "/")}
            className="flex items-center gap-3 transition-opacity hover:opacity-80"
            onClick={() => setOpen(false)}
          >
            <NASALogo />
            <div className="flex flex-col leading-tight">
              <span className="text-lg font-bold tracking-tight text-gray-50">
                {site.author.toUpperCase()}
              </span>
              <span className="text-xs tracking-wider text-gray-400">
                {dict.common.brandSub}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            {/* Search Publications on Zenodo */}
            <a
              href="https://zenodo.org/communities/mathematical-decryption/search"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded px-3 py-1.5 text-sm text-gray-300 transition-colors hover:bg-space-700 hover:text-white md:flex md:items-center md:gap-2"
            >
              <SearchIcon />
              <span>{dict.nav.search}</span>
            </a>

            <LanguageSwitcher current={locale} strippedPath={stripped} />

            {/* Mobile menu button */}
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="flex h-9 w-9 items-center justify-center text-gray-300 md:hidden"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Navigation Bar - Desktop */}
        <nav className="hidden border-t border-gray-800 md:block">
          <div className="flex items-center gap-6 py-3">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-sm font-medium uppercase tracking-wide text-gray-400 transition-colors hover:text-gray-200"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav className="border-t border-gray-800 bg-space-800 md:hidden">
          <div className="px-4 py-3">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded px-4 py-3 text-sm font-medium uppercase tracking-wide text-gray-300 transition-colors hover:bg-space-700"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://zenodo.org/communities/mathematical-decryption/search"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 flex w-full items-center gap-2 rounded px-4 py-3 text-sm text-gray-300 hover:bg-space-700"
            >
              <SearchIcon />
              <span>{dict.nav.search}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function LanguageSwitcher({
  current,
  strippedPath,
}: {
  current: Locale;
  strippedPath: string;
}) {
  return (
    <div className="flex items-center gap-1">
      {locales.map((l) => (
        <Link
          key={l}
          href={localePath(l, strippedPath)}
          hrefLang={l}
          aria-label={localeNames[l]}
          aria-current={l === current ? "true" : undefined}
          className={`rounded px-2 py-1 text-xs font-medium uppercase tracking-wider transition-colors ${
            l === current
              ? "bg-nasa-blue text-white"
              : "text-gray-400 hover:bg-space-700 hover:text-gray-200"
          }`}
        >
          {localeShort[l]}
        </Link>
      ))}
    </div>
  );
}

function NASALogo() {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-nasa-blue">
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
        <path
          d="M8 12h8M12 8v8"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="2" fill="white" />
      </svg>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" strokeLinecap="round" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
    </svg>
  );
}
