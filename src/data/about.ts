import type { Localized } from "@/i18n/config";

/** Textele paginii „Despre mine" — de completat/ajustat cu biografia reală. */
export const about: {
  intro: Localized;
  paragraphs: Localized[];
  principles: { title: Localized; text: Localized }[];
} = {
  intro: {
    ro: "Mă numesc George Dănică. De o viață caut același lucru sub forme mereu diferite: legea ascunsă care leagă numărul de lume, timpul de materie, omul de univers.",
    en: "My name is George Dănică. All my life I have sought the same thing in ever-changing forms: the hidden law that binds number to world, time to matter, man to the universe.",
    fr: "Je m'appelle George Dănică. Toute ma vie, j'ai cherché la même chose sous des formes toujours différentes : la loi cachée qui relie le nombre au monde, le temps à la matière, l'homme à l'univers.",
  },
  paragraphs: [
    {
      ro: "Am pornit de la o convingere simplă și, poate, îndrăzneață — că universul nu este o întâmplare, ci un text scris într-un limbaj pe care îl putem învăța să-l citim. Iar alfabetul acestui limbaj este matematica.",
      en: "I started from a simple and perhaps bold conviction — that the universe is not an accident, but a text written in a language we can learn to read. And the alphabet of this language is mathematics.",
      fr: "Je suis parti d'une conviction simple et peut-être audacieuse — que l'univers n'est pas un hasard, mais un texte écrit dans un langage que nous pouvons apprendre à lire. Et l'alphabet de ce langage, ce sont les mathématiques.",
    },
    {
      ro: "Cărțile mele nu sunt manuale și nu cer cititorului diplome. Sunt invitații la gândire. Fiecare volum decriptează câte o parte a aceleiași imagini: cum se nasc formele, de ce se repetă ritmurile, ce leagă originile de timpurile care vor veni.",
      en: "My books are not textbooks and require no diplomas from the reader. They are invitations to think. Each volume decrypts a part of the same image: how forms are born, why rhythms repeat, what connects the origins to the times to come.",
      fr: "Mes livres ne sont pas des manuels et n'exigent aucun diplôme du lecteur. Ce sont des invitations à penser. Chaque volume décrypte une partie de la même image : comment naissent les formes, pourquoi les rythmes se répètent, ce qui relie les origines aux temps à venir.",
    },
    {
      ro: "Cred că omul este știința timpurilor sale. Purtăm în noi tot ce s-a înțeles până acum și, în același timp, sămânța a ceea ce urmează să fie descoperit. A gândi înseamnă a continua acest lanț — de la origini, spre viitor.",
      en: "I believe that man is the science of his times. We carry within us everything that has been understood so far and, at the same time, the seed of what is yet to be discovered. To think is to continue this chain — from the origins, towards the future.",
      fr: "Je crois que l'homme est la science de son temps. Nous portons en nous tout ce qui a été compris jusqu'à présent et, en même temps, la graine de ce qui reste à découvrir. Penser, c'est prolonger cette chaîne — des origines vers l'avenir.",
    },
  ],
  principles: [
    {
      title: {
        ro: "Adevărul are formă",
        en: "Truth has form",
        fr: "La vérité a une forme",
      },
      text: {
        ro: "Ceea ce este adevărat tinde spre simplitate și simetrie. Frumusețea unei idei este adesea primul semn că e corectă.",
        en: "What is true tends towards simplicity and symmetry. The beauty of an idea is often the first sign that it is correct.",
        fr: "Ce qui est vrai tend vers la simplicité et la symétrie. La beauté d'une idée est souvent le premier signe qu'elle est juste.",
      },
    },
    {
      title: {
        ro: "Matematica este o limbă vie",
        en: "Mathematics is a living language",
        fr: "Les mathématiques sont une langue vivante",
      },
      text: {
        ro: "Nu doar calculează — descrie, povestește, prezice. Învățând-o, învățăm să dialogăm cu realul.",
        en: "It does not merely calculate — it describes, tells, predicts. By learning it, we learn to dialogue with the real.",
        fr: "Elles ne font pas que calculer — elles décrivent, racontent, prédisent. En les apprenant, nous apprenons à dialoguer avec le réel.",
      },
    },
    {
      title: {
        ro: "Cunoașterea nu are proprietar",
        en: "Knowledge has no owner",
        fr: "La connaissance n'a pas de propriétaire",
      },
      text: {
        ro: "Scriu pentru oricine este curios. Cunoașterea reală se dăruiește, nu se închide.",
        en: "I write for anyone who is curious. Real knowledge is given, not locked away.",
        fr: "J'écris pour quiconque est curieux. La véritable connaissance se donne, elle ne s'enferme pas.",
      },
    },
  ],
};
