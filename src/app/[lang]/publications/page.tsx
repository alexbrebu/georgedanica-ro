import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/publications">): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "ro";
  const dict = getDictionary(locale);
  return {
    title: dict.books.title,
    description: dict.books.intro,
  };
}

export default async function PublicationsPage({
  params,
}: PageProps<"/[lang]/publications">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  // All publications from Zenodo Mathematical Decryption community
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
      title: "Possible Explanations About the Unseen but Perceived",
      year: "2026",
      doi: "10.5281/zenodo.24906769",
      description: "Addresses unexplained phenomena through tachyonic and telepathic hypotheses linking thought to action via speculative physics.",
      pdfUrl: "https://zenodo.org/records/24906769",
      thumbnail: "https://zenodo.org/api/iiif/record:24906769:danica_posibile-explicatii-despre-nevazut.pdf/full/250,/0/default.jpg",
    },
    {
      title: "Ancient Terrestrial Millennial Planetary Floods",
      year: "2026",
      doi: "10.5281/zenodo.24906764",
      description: "Surveys catastrophic floods in mythology and early civilization, documenting accounts and evidence including the Black Sea flood hypothesis.",
      pdfUrl: "https://zenodo.org/records/24906764",
      thumbnail: "https://zenodo.org/api/iiif/record:24906764:danica_potopuri-planetare-milenare.pdf/full/250,/0/default.jpg",
    },
    {
      title: "Jesus the Above Came from Sirius",
      year: "2026",
      doi: "10.5281/zenodo.24906760",
      description: "Comparative religious examination linking Jesus etymologically to Sirius and contextualizing Christian themes within ancient religious traditions.",
      pdfUrl: "https://zenodo.org/records/24906760",
      thumbnail: "https://zenodo.org/api/iiif/record:24906760:danica_isus-cel-de-sus-venit-din-sirius.pdf/full/250,/0/default.jpg",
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
      title: "The Scientific Reading of the Apocalypses of the Universe",
      year: "2026",
      doi: "10.5281/zenodo.24906756",
      description: "Gathers apocalyptic predictions from multiple cultures within a broad cosmological frame covering myths through contemporary prophecies.",
      pdfUrl: "https://zenodo.org/records/24906756",
      thumbnail: "https://zenodo.org/api/iiif/record:24906756:danica_apocalipsele-universului-stiintifica.pdf/full/250,/0/default.jpg",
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
      title: "Apocalypse of the Universe: 16 Ways the Terrestrial World and the Universe Disappear",
      year: "2025",
      doi: "10.5281/zenodo.24906750",
      description: "Lists sixteen ways in which, in the author's view, the terrestrial world and the universe could come to an end.",
      pdfUrl: "https://zenodo.org/records/24906750",
      thumbnail: "https://zenodo.org/api/iiif/record:24906750:danica_apocalipsele-universului-16-moduri.pdf/full/250,/0/default.jpg",
    },
    {
      title: "Intelligent UFO Photonic Lights",
      year: "2025",
      doi: "10.5281/zenodo.24906748",
      description: "Distinguishes intelligent ufological photonic lights from physical craft, proposing they represent pure energy moving at high or tachyonic speeds.",
      pdfUrl: "https://zenodo.org/records/24906748",
      thumbnail: "https://zenodo.org/api/iiif/record:24906748:danica_inteligente-lumini-fotonice-ufologice.pdf/full/250,/0/default.jpg",
    },
    {
      title: "Terrestrial Humans, Slaves of Pre-Terrestrials and Extraterrestrials",
      year: "2025",
      doi: "10.5281/zenodo.24906746",
      description: "Develops thesis that terrestrial humans were created or engineered by pre-terrestrial or extraterrestrial beings.",
      pdfUrl: "https://zenodo.org/records/24906746",
      thumbnail: "https://zenodo.org/api/iiif/record:24906746:danica_oamenii-teresti-sclavii-ante-terestrilor.pdf/full/250,/0/default.jpg",
    },
    {
      title: "Habitable Planets vs Inhabited Planets",
      year: "2025",
      doi: "10.5281/zenodo.24906742",
      description: "Proposes mathematical conditions for a planet to be both habitable and inhabited including specific orbital and temporal characteristics.",
      pdfUrl: "https://zenodo.org/records/24906742",
      thumbnail: "https://zenodo.org/api/iiif/record:24906742:danica_planete-locuibile-vs-planete-locuite.pdf/full/250,/0/default.jpg",
    },
    {
      title: "Biblical Religious Accounts of UFOs and Extraterrestrials",
      year: "2025",
      doi: "10.5281/zenodo.24906738",
      description: "Interprets religious texts as references to cosmic beings, reading angels, gods and other celestial beings as extraterrestrial visitors.",
      pdfUrl: "https://zenodo.org/records/24906738",
      thumbnail: "https://zenodo.org/api/iiif/record:24906738:danica_marturisiri-religioase-despre-ozn.pdf/full/250,/0/default.jpg",
    },
    {
      title: "The Mathematics of Matter: Nature's Bible",
      year: "2025",
      doi: "10.5281/zenodo.24906736",
      description: "Synthesizes mathematical foundations of science, proposing mathematical quanta as constituents of cosmic phenomena.",
      pdfUrl: "https://zenodo.org/records/24906736",
      thumbnail: "https://zenodo.org/api/iiif/record:24906736:danica_algebra-materiei-universale.pdf/full/250,/0/default.jpg",
    },
    {
      title: "Pre-Terrestrial Civilizations Existing Before Terrestrial Ones",
      year: "2025",
      doi: "10.5281/zenodo.24906734",
      description: "Presents author's interpretations of advanced civilizations predating known history, discussing pyramids on Earth and Mars.",
      pdfUrl: "https://zenodo.org/records/24906734",
      thumbnail: "https://zenodo.org/api/iiif/record:24906734:danica_civilizatii-ante-terestre.pdf/full/250,/0/default.jpg",
    },
    {
      title: "Terra as a Dyson Sphere",
      year: "2024",
      doi: "10.5281/zenodo.24906732",
      description: "Proposes Earth functions as managed structure, using the 25,920-year precession cycle to argue for artificial intervention.",
      pdfUrl: "https://zenodo.org/records/24906732",
      thumbnail: "https://zenodo.org/api/iiif/record:24906732:danica_terra-sfera-dyson.pdf/full/250,/0/default.jpg",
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
      title: "Lenticular Universe",
      year: "2024",
      doi: "10.5281/zenodo.24906720",
      description: "Bilingual work presenting a lenticular, mathematical structure cosmological model utilizing constants φ, π, τ, and Σ.",
      pdfUrl: "https://zenodo.org/records/24906720",
      thumbnail: "https://zenodo.org/api/iiif/record:24906720:danica_universum-lenticular.pdf/full/250,/0/default.jpg",
    },
    {
      title: "Probabilistic Multiuniverse",
      year: "2024",
      doi: "10.5281/zenodo.24906712",
      description: "Bilingual model proposing twelve grouped multiverses related to Webb telescope galaxy group observations.",
      pdfUrl: "https://zenodo.org/records/24906712",
      thumbnail: "https://zenodo.org/api/iiif/record:24906712:danica_multiuniversum-probabilistic.pdf/full/250,/0/default.jpg",
    },
    {
      title: "Chronology of the Apocalypses of Planet Earth",
      year: "2024",
      doi: "10.5281/zenodo.24906700",
      description: "Encyclopedic assembly of catastrophic events including floods, earthquakes, volcanic eruptions, impacts and other catastrophes.",
      pdfUrl: "https://zenodo.org/records/24906700",
      thumbnail: "https://zenodo.org/api/iiif/record:24906700:danica_cronologia-apocalipselor-planetei-terra.pdf/full/250,/0/default.jpg",
    },
  ];

  return (
    <div className="bg-space-950">
      {/* Hero Section */}
      <section className="border-b border-gray-800 bg-gradient-to-b from-space-900 to-space-950 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-3xl">
            <span className="nasa-eyebrow">Complete Works</span>
            <h1 className="nasa-heading mt-4 text-4xl text-white md:text-5xl">
              All Publications
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-300">
              Complete collection of mathematical decryption research, freely available
              under CC-BY-4.0 license on Zenodo.
            </p>
          </div>
        </div>
      </section>

      {/* Publications Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex items-center justify-between">
            <p className="text-gray-400">
              {publications.length} publications available
            </p>
            <a
              href="https://zenodo.org/communities/mathematical-decryption"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              View on Zenodo →
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publications.map((pub) => (
              <PublicationCard key={pub.doi} publication={pub} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function PublicationCard({ publication }: { publication: any }) {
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
          <span className="text-xs text-gray-500">DOI</span>
        </div>
        <h3 className="mb-3 text-lg font-bold leading-tight text-white group-hover:text-blue-400">
          {publication.title}
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-gray-400">
          {publication.description}
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-blue-400">
          <span>Read More</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </a>
  );
}
