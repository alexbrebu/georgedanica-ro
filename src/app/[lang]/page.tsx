import Link from "next/link";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { localePath } from "@/i18n/paths";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  // Zenodo books data - featured publications
  const publications = [
    {
      title: "The Spheres of the Universe, Volume 1",
      year: "2026",
      doi: "10.5281/zenodo.24906775",
      description: "Bilingual cosmology work describing the history of the universe from its earliest moments to the present through spherical to lenticular transformation.",
      pdfUrl: "https://zenodo.org/records/24906775",
      thumbnail: "https://zenodo.org/api/iiif/record:24906775:danica_sferele-universului-vol-1.pdf/full/250,/0/default.jpg",
    },
    {
      title: "Pre-Terrestrial Astronomy",
      year: "2026",
      doi: "10.5281/zenodo.24906771",
      description: "Examines stone spheres found globally and proposes they represent ante-terrestrial civilizations existing before documented history.",
      pdfUrl: "https://zenodo.org/records/24906771",
      thumbnail: "https://zenodo.org/api/iiif/record:24906771:danica_astronomia-ante-terestra.pdf/full/250,/0/default.jpg",
    },
    {
      title: "The Trigonometric Universe",
      year: "2024",
      doi: "10.5281/zenodo.24906717",
      description: "Work proposing universe structure based on mathematical constants φ, π, τ with trilingual text in Romanian, English, and French.",
      pdfUrl: "https://zenodo.org/records/24906717",
      thumbnail: "https://zenodo.org/api/iiif/record:24906717:danica_universul-trigonometric.pdf/full/250,/0/default.jpg",
    },
    {
      title: "Tachyonic Extraterrestrial Science and Technology",
      year: "2026",
      doi: "10.5281/zenodo.24906752",
      description: "Surveys extraterrestrial intelligence and tachyonic phenomena, compiling dated reports of unidentified flying objects from many countries.",
      pdfUrl: "https://zenodo.org/records/24906752",
      thumbnail: "https://zenodo.org/api/iiif/record:24906752:danica_stiinte-tehnologii-tahionice-extraterestre.pdf/full/250,/0/default.jpg",
    },
    {
      title: "Geno Genesis: The Universal Existential DNA Genome",
      year: "2026",
      doi: "10.5281/zenodo.24906758",
      description: "Explores genome structure through numerology, proposing mathematical values such as 1, the golden ratio (1.6), 2, pi, tau and the number 10 govern existence.",
      pdfUrl: "https://zenodo.org/records/24906758",
      thumbnail: "https://zenodo.org/api/iiif/record:24906758:danica_geno-geneza-genomului-adn.pdf/full/250,/0/default.jpg",
    },
    {
      title: "Terra as a Dyson Sphere",
      year: "2024",
      doi: "10.5281/zenodo.24906732",
      description: "Proposes Earth functions as managed structure, using the 25,920-year precession cycle to argue for artificial intervention.",
      pdfUrl: "https://zenodo.org/records/24906732",
      thumbnail: "https://zenodo.org/api/iiif/record:24906732:danica_terra-sfera-dyson.pdf/full/250,/0/default.jpg",
    },
  ];

  const researchAreas = [
    {
      title: dict.home.mathematicalCosmology,
      description: dict.home.mathematicalCosmologyDesc,
      icon: "🌌",
    },
    {
      title: dict.home.anteTerrestrialCivilizations,
      description: dict.home.anteTerrestrialCivilizationsDesc,
      icon: "🗿",
    },
    {
      title: dict.home.tachyonicPhysics,
      description: dict.home.tachyonicPhysicsDesc,
      icon: "⚡",
    },
    {
      title: dict.home.genomicMathematics,
      description: dict.home.genomicMathematicsDesc,
      icon: "🧬",
    },
    {
      title: dict.home.apocalypticChronology,
      description: dict.home.apocalypticChronologyDesc,
      icon: "🌊",
    },
    {
      title: dict.home.ancientAstronomy,
      description: dict.home.ancientAstronomyDesc,
      icon: "🔭",
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section id="hero" className="relative overflow-hidden bg-black">
        {/* Nebula Background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url(/images/nebula-hero.jpg)",
            }}
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-space-950" />
          {/* Additional blue tint overlay */}
          <div className="absolute inset-0 bg-nasa-blue/10" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 md:py-32">
          <div className="text-center">
            <div className="mb-6 inline-block">
              <span className="nasa-eyebrow">{dict.home.heroEyebrow}</span>
            </div>
            <h1 className="nasa-heading mx-auto max-w-4xl text-4xl text-white md:text-6xl lg:text-7xl">
              {dict.home.heroTitle}{" "}
              <span className="text-nasa-gradient">{dict.home.heroTitleHighlight}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300 md:text-xl">
              {dict.home.heroDescription}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://zenodo.org/communities/mathematical-decryption"
                target="_blank"
                rel="noopener noreferrer"
                className="nasa-button"
              >
                {dict.home.viewAllPublications}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="nasa-button-secondary"
              >
                {dict.home.contactAuthor}
              </a>
            </div>
            <div className="mt-6 flex items-center justify-center">
              <a
                href={site.social.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gray-700 bg-space-800/50 px-4 py-2 text-sm text-gray-300 transition-colors hover:border-blue-500 hover:bg-space-800 hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM8.5 7.5h7v9h-7v-9z"/>
                </svg>
                {dict.home.orcidLabel}: 0009-0001-4627-9372
              </a>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="relative border-t border-gray-800 bg-space-900/50 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 py-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              <Stat number="20+" label={dict.home.statsPublications} />
              <Stat number="2026" label={dict.home.statsLatestRelease} />
              <Stat number={dict.home.statsAccess} label={dict.home.statsAccess} />
              <Stat number="CC-BY-4.0" label={dict.home.statsLicense} />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PUBLICATIONS */}
      <section className="bg-space-950 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <span className="nasa-eyebrow">{dict.home.latestResearch}</span>
              <h2 className="nasa-heading mt-3 text-3xl text-white md:text-4xl">
                {dict.home.featuredPublications}
              </h2>
            </div>
            <a
              href="https://zenodo.org/communities/mathematical-decryption/records?q=&l=list&p=1&s=10&sort=newest"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-sm font-medium text-blue-400 transition-colors hover:text-blue-300 md:block"
            >
              {dict.home.viewAll} →
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publications.map((pub) => (
              <PublicationCard key={pub.doi} publication={pub} dict={dict} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <a
              href="https://zenodo.org/communities/mathematical-decryption/records?q=&l=list&p=1&s=10&sort=newest"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              {dict.home.viewAllPublications} →
            </a>
          </div>
        </div>
      </section>

      {/* MULTIMEDIA / VIDEOS */}
      <section id="video" className="border-t border-gray-800 bg-space-900 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <span className="nasa-eyebrow">{dict.home.multimedia}</span>
            <h2 className="nasa-heading mt-3 text-3xl text-white md:text-4xl">
              {dict.home.videoArchive}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-400">
              {dict.home.videoDescription}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <VideoCard
              videoId="v3NPq_l_T4E"
              title="Antologia eroilor argeșeni și mușceleni"
              description="Symposium presentation on the anthology of Argeș and Muscel heroes"
            />
            <VideoCard
              videoId="juXxKmK_JkY"
              title="Proiectul Decriptări matematice"
              description="Introduction to the Mathematical Decryptions project by George Dănică"
            />
            <VideoCard
              videoId="jb4R9tRKcw8"
              title="Antologia razelor solare"
              description="Analysis of solar rays during the solstice period"
            />
            <VideoCard
              videoId="DSX7W5nma-g"
              title="De ce crapă ghețarii"
              description="Scientific explanation of glacier fracturing phenomena"
            />
            <VideoCard
              videoId="SC2dkbnfDdI"
              title="Economia în pandemie"
              description="Economic analysis during pandemic conditions"
            />
            <VideoCard
              videoId="hfoRI6C3WjQ"
              title="Importanța astronomiei"
              description="The significance of astronomy in understanding our universe"
            />
            <VideoCard
              videoId="OmvrXfhgesY"
              title="Misterele Efectului de Piramidă"
              description="Exploring the mysteries of the Pyramid Effect"
            />
            <VideoCard
              videoId="W2QPPyLfEpc"
              title="Motivația serbării datei Paștelui"
              description="Mathematical motivation behind the celebration date of Easter"
            />
          </div>
        </div>
      </section>

      {/* RESEARCH AREAS */}
      <section className="border-t border-gray-800 bg-space-950 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <span className="nasa-eyebrow">{dict.home.researchFocus}</span>
            <h2 className="nasa-heading mt-3 text-3xl text-white md:text-4xl">
              {dict.home.areasOfInvestigation}
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {researchAreas.map((area, idx) => (
              <ResearchArea
                key={idx}
                title={area.title}
                description={area.description}
                icon={area.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE SPOTLIGHT */}
      <section className="border-t border-gray-800 bg-space-950 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8">
            <span className="nasa-eyebrow">{dict.home.researchArchive}</span>
            <h2 className="nasa-heading mt-3 text-2xl text-white md:text-3xl">
              {dict.home.publicationOfTheDay}
            </h2>
          </div>

          <div className="overflow-hidden rounded-lg border border-gray-800 bg-space-900">
            <div className="grid md:grid-cols-2">
              <div className="relative h-80 bg-gradient-to-br from-blue-900/20 to-transparent md:h-auto">
                <div className="flex h-full items-center justify-center p-8">
                  <div className="text-center">
                    <div className="mb-4 text-6xl">📚</div>
                    <p className="text-sm text-gray-400">
                      {dict.home.exploreArchive}
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-white">
                  {dict.home.mathematicalUniverse}
                </h3>
                <p className="mt-4 leading-relaxed text-gray-300">
                  {dict.home.mathematicalUniverseDesc}
                </p>
                <a
                  href="https://zenodo.org/communities/mathematical-decryption"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300"
                >
                  {dict.home.exploreFullArchive}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="border-t border-gray-800 bg-space-900 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <span className="nasa-eyebrow">{dict.about.eyebrow}</span>
            <h2 className="nasa-heading mt-3 text-3xl text-white md:text-4xl">
              {dict.about.title}
            </h2>
          </div>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xl leading-relaxed text-gray-300">
              {site.author} {dict.about.role.toLowerCase()}
            </p>
            <div className="mt-8 flex items-center justify-center gap-6">
              <a
                href={site.social.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM8.5 7.5h7v9h-7v-9z"/>
                </svg>
                ORCID Profile
              </a>
              <a
                href={site.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                YouTube Channel
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ALL PUBLICATIONS SECTION */}
      <section id="publications" className="border-t border-gray-800 bg-space-950 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <span className="nasa-eyebrow">{dict.publications.eyebrow}</span>
            <h2 className="nasa-heading mt-3 text-3xl text-white md:text-4xl">
              {dict.publications.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-400">
              {dict.publications.intro}
            </p>
          </div>
          <div className="mb-8 text-center">
            <a
              href="https://zenodo.org/communities/mathematical-decryption"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              {dict.publications.viewOnZenodo} →
            </a>
          </div>
        </div>
      </section>

      {/* SUPPORT SECTION */}
      <section id="support" className="border-t border-gray-800 bg-space-900 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 text-center">
            <span className="nasa-eyebrow">{dict.support.eyebrow}</span>
            <h2 className="nasa-heading mt-3 text-3xl text-white md:text-4xl">
              {dict.support.title}
            </h2>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Support Info */}
            <div className="rounded-lg border border-gray-800 bg-space-800 p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-nasa-blue/20">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{dict.support.donationInfo}</h3>
                  <p className="text-sm text-gray-400">{dict.support.intro}</p>
                </div>
              </div>
              <p className="text-gray-300">
                {dict.support.donationText}
              </p>
            </div>

            {/* Banking Details */}
            <div className="rounded-lg border border-gray-800 bg-space-800 p-8">
              <h3 className="mb-6 text-lg font-bold text-white">{dict.support.romanianBanking}</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-400">{dict.support.accountHolder}</div>
                  <div className="text-white">{site.banking.accountHolder}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400">IBAN</div>
                  <div className="text-white font-mono text-sm">{site.banking.iban}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400">{dict.support.bankName}</div>
                  <div className="text-white">{site.banking.bankName}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400">{dict.support.currency}</div>
                  <div className="text-white">{site.banking.currency}</div>
                </div>
              </div>
              <div className="mt-6 rounded bg-blue-900/20 p-4">
                <p className="text-sm text-gray-300">
                  {dict.support.noteText}
                </p>
              </div>
            </div>
          </div>

          {/* Impact Section */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-gray-800 bg-space-800 p-6">
              <h4 className="mb-2 font-bold text-white">{dict.support.publicationCosts}</h4>
              <p className="text-sm text-gray-400">{dict.support.publicationCostsText}</p>
            </div>
            <div className="rounded-lg border border-gray-800 bg-space-800 p-6">
              <h4 className="mb-2 font-bold text-white">{dict.support.researchTools}</h4>
              <p className="text-sm text-gray-400">{dict.support.researchToolsText}</p>
            </div>
            <div className="rounded-lg border border-gray-800 bg-space-800 p-6">
              <h4 className="mb-2 font-bold text-white">{dict.support.freeAccess}</h4>
              <p className="text-sm text-gray-400">{dict.support.freeAccessText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="border-t border-gray-800 bg-space-950 py-20">
        <div className="mx-auto max-w-4xl px-4">
          <div className="mb-12 text-center">
            <span className="nasa-eyebrow">{dict.contact.eyebrow}</span>
            <h2 className="nasa-heading mt-3 text-3xl text-white md:text-4xl">
              {dict.contact.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-400">
              {dict.contact.intro}
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="rounded-lg border border-gray-800 bg-space-900 p-6">
                <div className="mb-2 flex items-center gap-2 text-blue-400">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <path d="m22 6-10 7L2 6" />
                  </svg>
                  <span className="font-medium">{dict.contact.email}</span>
                </div>
                <a href={`mailto:${site.email}`} className="text-gray-300 hover:text-white">
                  {site.email}
                </a>
              </div>

              <div className="rounded-lg border border-gray-800 bg-space-900 p-6">
                <div className="mb-2 flex items-center gap-2 text-blue-400">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="10" r="3" />
                    <path d="M12 2a8 8 0 0 0-8 8c0 5 8 12 8 12s8-7 8-12a8 8 0 0 0-8-8z" />
                  </svg>
                  <span className="font-medium">{dict.contact.location}</span>
                </div>
                <p className="text-gray-300">România</p>
              </div>
            </div>

            {/* Contact Button */}
            <div className="flex items-center justify-center">
              <a
                href={`mailto:${site.email}?cc=${site.emailTechnical}`}
                className="nasa-button w-full md:w-auto"
              >
                {dict.contact.send}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function PublicationCard({ publication, dict }: { publication: any; dict: any }) {
  return (
    <a
      href={publication.pdfUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="nasa-card group block overflow-hidden rounded-lg p-0"
    >
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-900/10 to-transparent">
        {publication.thumbnail ? (
          <img
            src={publication.thumbnail}
            alt={publication.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-6xl">
            📄
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded bg-nasa-blue px-2 py-0.5 text-xs font-bold text-white">
            {publication.year}
          </span>
          <span className="text-xs text-gray-500">{dict.home.doi}</span>
        </div>
        <h3 className="mb-3 text-lg font-bold leading-tight text-white group-hover:text-blue-400">
          {publication.title}
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-gray-400">
          {publication.description}
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-blue-400">
          <span>{dict.home.readMore}</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </a>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl font-bold text-white md:text-4xl">{number}</div>
      <div className="mt-1 text-sm uppercase tracking-wider text-gray-400">
        {label}
      </div>
    </div>
  );
}

function ResearchArea({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: string;
}) {
  return (
    <div className="rounded-lg border border-gray-800 bg-space-800 p-6 transition-colors hover:border-blue-900">
      <div className="mb-4 text-4xl">{icon}</div>
      <h3 className="mb-3 text-lg font-bold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-gray-400">{description}</p>
    </div>
  );
}

function VideoCard({
  videoId,
  title,
  description,
}: {
  videoId: string;
  title: string;
  description: string;
}) {
  return (
    <div className="nasa-card group overflow-hidden rounded-lg">
      <div className="relative aspect-video overflow-hidden bg-black">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0"
        />
      </div>
      <div className="p-4">
        <h3 className="mb-2 font-bold text-white group-hover:text-blue-400">
          {title}
        </h3>
        <p className="text-sm text-gray-400">{description}</p>
      </div>
    </div>
  );
}
