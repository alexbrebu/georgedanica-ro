import type { Localized } from "@/i18n/config";

export type Video = {
  id: string;
  title: Localized;
  description: Localized;
  /** ID YouTube (partea de după v=) sau „" dacă e doar placeholder */
  youtubeId?: string;
};

export const videos: Video[] = [
  {
    id: "v3NPq_l_T4E",
    title: {
      ro: "Antologia eroilor argeșeni și mușceleni",
      en: "Anthology of Argeș and Muscel Heroes",
      fr: "Anthologie des héros d'Argeș et Muscel",
    },
    description: {
      ro: "Prezentare la simpozion despre antologia eroilor din Argeș și Muscel.",
      en: "Symposium presentation on the anthology of Argeș and Muscel heroes.",
      fr: "Présentation au symposium sur l'anthologie des héros d'Argeș et Muscel.",
    },
    youtubeId: "v3NPq_l_T4E",
  },
  {
    id: "juXxKmK_JkY",
    title: {
      ro: "Proiectul Decriptări matematice al lui George Dănică",
      en: "George Dănică's Mathematical Decryptions Project",
      fr: "Le projet Décryptages mathématiques de George Dănică",
    },
    description: {
      ro: "Introducere în proiectul Decriptări matematice și viziunea autorului.",
      en: "Introduction to the Mathematical Decryptions project and the author's vision.",
      fr: "Introduction au projet Décryptages mathématiques et à la vision de l'auteur.",
    },
    youtubeId: "juXxKmK_JkY",
  },
  {
    id: "jb4R9tRKcw8",
    title: {
      ro: "Antologia razelor solare, în perioada solstițiului",
      en: "Anthology of Solar Rays During the Solstice",
      fr: "Anthologie des rayons solaires pendant le solstice",
    },
    description: {
      ro: "Analiză a razelor solare și comportamentul lor în perioada solstițiului.",
      en: "Analysis of solar rays and their behavior during the solstice period.",
      fr: "Analyse des rayons solaires et de leur comportement pendant la période du solstice.",
    },
    youtubeId: "jb4R9tRKcw8",
  },
  {
    id: "DSX7W5nma-g",
    title: {
      ro: "De ce crapă ghețarii",
      en: "Why Glaciers Crack",
      fr: "Pourquoi les glaciers se fissurent",
    },
    description: {
      ro: "Explicație științifică despre fenomenul de crăpare a ghețarilor.",
      en: "Scientific explanation of glacier fracturing phenomena.",
      fr: "Explication scientifique du phénomène de fissuration des glaciers.",
    },
    youtubeId: "DSX7W5nma-g",
  },
  {
    id: "SC2dkbnfDdI",
    title: {
      ro: "Economia în pandemie",
      en: "Economy During Pandemic",
      fr: "Économie pendant la pandémie",
    },
    description: {
      ro: "Analiză economică în contextul condițiilor pandemice.",
      en: "Economic analysis during pandemic conditions.",
      fr: "Analyse économique dans des conditions pandémiques.",
    },
    youtubeId: "SC2dkbnfDdI",
  },
  {
    id: "hfoRI6C3WjQ",
    title: {
      ro: "Importanța astronomiei",
      en: "The Importance of Astronomy",
      fr: "L'importance de l'astronomie",
    },
    description: {
      ro: "Semnificația astronomiei în înțelegerea universului nostru.",
      en: "The significance of astronomy in understanding our universe.",
      fr: "L'importance de l'astronomie pour comprendre notre univers.",
    },
    youtubeId: "hfoRI6C3WjQ",
  },
  {
    id: "OmvrXfhgesY",
    title: {
      ro: "Misterele Efectului de Piramidă",
      en: "Mysteries of the Pyramid Effect",
      fr: "Mystères de l'effet pyramidal",
    },
    description: {
      ro: "Explorarea misterelor efectului de piramidă din perspectivă matematică.",
      en: "Exploring the mysteries of the Pyramid Effect from a mathematical perspective.",
      fr: "Explorer les mystères de l'effet pyramidal d'un point de vue mathématique.",
    },
    youtubeId: "OmvrXfhgesY",
  },
  {
    id: "W2QPPyLfEpc",
    title: {
      ro: "Motivația serbării datei Paștelui la creștini",
      en: "Mathematical Motivation Behind Easter Date",
      fr: "Motivation mathématique de la date de Pâques",
    },
    description: {
      ro: "Motivația matematică din spatele calculării datei sărbătorii Paștelui.",
      en: "Mathematical motivation behind the calculation of Easter celebration date.",
      fr: "Motivation mathématique derrière le calcul de la date de célébration de Pâques.",
    },
    youtubeId: "W2QPPyLfEpc",
  },
];
