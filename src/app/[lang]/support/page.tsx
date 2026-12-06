import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { BankingDetail } from "@/components/banking-detail";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/support">): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "ro";
  return {
    title: "Support the Project",
    description: "Support mathematical decryption research through donations",
  };
}

export default async function SupportPage({
  params,
}: PageProps<"/[lang]/support">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <div className="bg-space-950">
      {/* Hero Section */}
      <section className="border-b border-gray-800 bg-gradient-to-b from-space-900 to-space-950 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-3xl">
            <span className="nasa-eyebrow">Support</span>
            <h1 className="nasa-heading mt-4 text-4xl text-white md:text-5xl">
              Support the Research
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-300">
              Your support helps continue independent research in mathematical decryption,
              cosmology, and the exploration of universal mathematical laws.
            </p>
          </div>
        </div>
      </section>

      {/* Banking Details Section */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <div className="mb-12 text-center">
            <h2 className="nasa-heading text-3xl text-white">
              Donation Information
            </h2>
            <p className="mt-4 text-gray-400">
              All donations are used exclusively for research, publication costs, and open-access distribution
            </p>
          </div>

          <div className="rounded-lg border border-gray-800 bg-space-900 p-8">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-nasa-blue/20">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                  <line x1="1" y1="10" x2="23" y2="10" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Bank Transfer</h3>
                <p className="text-sm text-gray-400">Romanian Banking Details</p>
              </div>
            </div>

            <div className="space-y-6">
              <BankingDetail
                label="Account Holder"
                value={site.banking.accountHolder}
              />
              <BankingDetail
                label="IBAN"
                value={site.banking.iban}
                copyable
              />
              <BankingDetail
                label="Bank Name"
                value={site.banking.bankName}
              />
              <BankingDetail
                label="SWIFT/BIC Code"
                value={site.banking.swift}
              />
              <BankingDetail
                label="Currency"
                value={site.banking.currency}
              />
            </div>

            <div className="mt-8 rounded border border-blue-900/50 bg-nasa-blue/10 p-4">
              <p className="text-sm text-gray-300">
                <strong className="text-white">Note:</strong> Please include "Mathematical Decryption Support"
                in the payment reference or notes field when making your donation.
              </p>
            </div>
          </div>

          {/* Impact Section */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-gray-800 bg-space-800 p-6 text-center">
              <div className="mb-3 text-4xl">📚</div>
              <h3 className="mb-2 font-bold text-white">Publication Costs</h3>
              <p className="text-sm text-gray-400">
                Cover open-access publication fees and digital distribution
              </p>
            </div>
            <div className="rounded-lg border border-gray-800 bg-space-800 p-6 text-center">
              <div className="mb-3 text-4xl">🔬</div>
              <h3 className="mb-2 font-bold text-white">Research Tools</h3>
              <p className="text-sm text-gray-400">
                Fund software, data analysis tools, and computational resources
              </p>
            </div>
            <div className="rounded-lg border border-gray-800 bg-space-800 p-6 text-center">
              <div className="mb-3 text-4xl">🌍</div>
              <h3 className="mb-2 font-bold text-white">Free Access</h3>
              <p className="text-sm text-gray-400">
                Ensure all research remains freely accessible to everyone
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative Support Section */}
      <section className="border-t border-gray-800 bg-space-900 py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="nasa-heading mb-8 text-center text-2xl text-white">
            Other Ways to Support
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-gray-800 bg-space-800 p-6">
              <h3 className="mb-3 flex items-center gap-2 font-bold text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                </svg>
                Cite the Research
              </h3>
              <p className="text-sm text-gray-400">
                Reference publications in your academic work and help spread awareness
                of mathematical decryption research.
              </p>
            </div>
            <div className="rounded-lg border border-gray-800 bg-space-800 p-6">
              <h3 className="mb-3 flex items-center gap-2 font-bold text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                  <line x1="6" y1="1" x2="6" y2="4" />
                  <line x1="10" y1="1" x2="10" y2="4" />
                  <line x1="14" y1="1" x2="14" y2="4" />
                </svg>
                Share the Work
              </h3>
              <p className="text-sm text-gray-400">
                Share publications and videos with colleagues, students, and anyone
                interested in mathematical cosmology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-gray-800 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="nasa-heading text-3xl text-white">
            Thank You for Your Support
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-300">
            Every contribution, no matter the size, makes a difference in advancing
            independent mathematical research.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="https://zenodo.org/communities/mathematical-decryption"
              target="_blank"
              rel="noopener noreferrer"
              className="nasa-button"
            >
              View Publications
            </a>
            <a href="/" className="nasa-button-secondary">
              Back to Home
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
