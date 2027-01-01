import heroImg from "@/assets/hero.jpg.asset.json";
import raumImg from "@/assets/raum.jpg.asset.json";
import handImg from "@/assets/hand.jpg.asset.json";
import kindImg from "@/assets/kind.jpg.asset.json";
import seniorenImg from "@/assets/senioren.jpg.asset.json";
import orthoImg from "@/assets/ortho.jpg.asset.json";
import neuroImg from "@/assets/neuro.jpg.asset.json";
import psychImg from "@/assets/psych.jpg.asset.json";
import materialImg from "@/assets/material.jpg.asset.json";
import empfangImg from "@/assets/empfang.jpg.asset.json";

export const SITE_NAME = "Ergotherapie Pieper";
export const INSTAGRAM_URL = "https://www.instagram.com/ergotherapie.pieper/";
export const INSTAGRAM_HANDLE = "@ergotherapie.pieper";

export const images = {
  hero: heroImg.url,
  raum: raumImg.url,
  material: materialImg.url,
  empfang: empfangImg.url,
};

export interface Specialty {
  slug: string;
  nr: string;
  title: string;
  motto: string;
  short: string;
  description: string;
  quote?: string;
  anlaesse: string[];
  image: string;
  imageAlt: string;
}

export const specialties: Specialty[] = [
  {
    slug: "handtherapie",
    nr: "01",
    title: "Handtherapie",
    motto: "Feine Motorik, Kraft und Beweglichkeit.",
    short: "Feine Motorik, Kraft und Beweglichkeit der Hände zurückgewinnen.",
    description:
      "Unsere Hände begleiten uns durch jeden Handgriff des Tages. Nach Verletzungen, Operationen oder bei Erkrankungen unterstützen wir Sie dabei, feine Motorik, Kraft und Beweglichkeit Schritt für Schritt zurückzugewinnen – damit Greifen, Schreiben und Gestalten wieder selbstverständlich werden.",
    anlaesse: [
      "Nach Frakturen und Sehnenverletzungen",
      "Nach Operationen an Hand und Unterarm",
      "Arthrose und rheumatische Erkrankungen",
      "Karpaltunnelsyndrom und Nervenverletzungen",
      "Narbenbehandlung und Sensibilitätstraining",
    ],
    image: handImg.url,
    imageAlt: "Hände kneten orangefarbene Therapieknete auf einem Holztisch",
  },
  {
    slug: "paediatrie",
    nr: "02",
    title: "Pädiatrie",
    motto: "Kinder stark machen!",
    short:
      "Kinder spielerisch begleiten, Fähigkeiten entdecken und erweitern – für mehr Selbstständigkeit im Alltag.",
    description:
      "Wir begleiten Kinder spielerisch dabei, ihre Fähigkeiten zu entdecken und zu erweitern – für mehr Selbstständigkeit im Alltag, in der Kita und in der Schule. Mit Freude entdecken, spielerisch lernen und gemeinsam wachsen!",
    quote: "Jedes Kind ist einzigartig!",
    anlaesse: [
      "Entwicklungsverzögerungen",
      "Schwierigkeiten in der Fein- und Grafomotorik",
      "Konzentration und Aufmerksamkeit, z. B. AD(H)S",
      "Wahrnehmungs- und Koordinationsschwierigkeiten",
      "Unterstützung im sozialen Miteinander",
    ],
    image: kindImg.url,
    imageAlt: "Ein Kind stapelt konzentriert bunte Holzbausteine",
  },
  {
    slug: "geriatrie",
    nr: "03",
    title: "Geriatrie",
    motto: "Aktiv. Selbstständig. Lebenswert.",
    short: "Fähigkeiten erhalten und so lange wie möglich selbstständig im Alltag bleiben.",
    description:
      "Im höheren Lebensalter geht es darum, Fähigkeiten zu erhalten und so lange wie möglich selbstständig im eigenen Alltag zu bleiben. Wir trainieren das, was Ihnen wichtig ist – vom Ankleiden über das Gedächtnis bis zur sicheren Bewegung in den eigenen vier Wänden.",
    anlaesse: [
      "Demenzielle Erkrankungen",
      "Nach Stürzen, Frakturen und Klinikaufenthalten",
      "Morbus Parkinson",
      "Nachlassende Kraft, Beweglichkeit und Ausdauer",
      "Gedächtnis- und Orientierungstraining",
    ],
    image: seniorenImg.url,
    imageAlt: "Ein älteres Paar geht Arm in Arm eine Allee entlang",
  },
  {
    slug: "orthopaedie",
    nr: "04",
    title: "Orthopädie",
    motto: "Bewegung. Selbstständigkeit. Lebensqualität.",
    short: "Körperliche Fähigkeiten wiederherstellen und erhalten.",
    description:
      "Nach Verletzungen, Operationen oder bei chronischen Beschwerden helfen wir Ihnen, körperliche Fähigkeiten wiederherzustellen und zu erhalten. Bewegung fördern, Fähigkeiten stärken und gemeinsam Fortschritte erzielen.",
    anlaesse: [
      "Nach Gelenkersatz und Operationen",
      "Frakturen und Verletzungen des Bewegungsapparates",
      "Arthrose und rheumatische Erkrankungen",
      "Beschwerden an Schulter, Arm und Wirbelsäule",
      "Gelenkschutz und Alltagstraining",
    ],
    image: orthoImg.url,
    imageAlt: "Ein Mann trainiert mit einem Übungsband seine Schulter",
  },
  {
    slug: "neurologie",
    nr: "05",
    title: "Neurologie",
    motto: "Gemeinsam neue Wege gehen!",
    short:
      "Vorhandene Fähigkeiten fördern und Menschen mit neurologischen Erkrankungen zu mehr Selbstständigkeit begleiten.",
    description:
      "Wir unterstützen Menschen mit neurologischen Erkrankungen dabei, vorhandene Fähigkeiten zu fördern, und begleiten sie zu mehr Selbstständigkeit. Dabei orientieren wir uns an Ihrem Alltag und an dem, was Sie wieder erreichen möchten.",
    anlaesse: [
      "Schlaganfall",
      "Multiple Sklerose",
      "Morbus Parkinson",
      "Schädel-Hirn-Verletzungen",
      "Polyneuropathien und Querschnittlähmung",
    ],
    image: neuroImg.url,
    imageAlt: "Eine Frau setzt Holzstifte in ein Steckbrett",
  },
  {
    slug: "psychiatrie",
    nr: "06",
    title: "Psychiatrie",
    motto: "Stärken. Verstehen. Leben.",
    short: "Begleitung zu mehr Stabilität, Selbstbestimmung und Lebensqualität.",
    description:
      "Wir begleiten Sie auf dem Weg zu mehr Stabilität, Selbstbestimmung und Lebensqualität. In einem geschützten Rahmen arbeiten wir an Tagesstruktur, Belastbarkeit und dem Vertrauen in die eigenen Fähigkeiten.",
    quote: "Stärken entdecken. Wege finden.",
    anlaesse: [
      "Depressionen",
      "Angst- und Belastungsstörungen",
      "Erschöpfung und Burn-out",
      "Psychosen",
      "Abhängigkeitserkrankungen",
    ],
    image: psychImg.url,
    imageAlt: "Ein Mann formt in Ruhe eine kleine Schale aus Ton",
  },
];

export const fachbereichOptions = [...specialties.map((s) => s.title), "Noch unsicher"];

export const steps = [
  {
    nr: "1",
    title: "Verordnung",
    text: "Ihre Haus- oder Fachärztin bzw. Ihr Arzt stellt eine Heilmittelverordnung für Ergotherapie aus.",
  },
  {
    nr: "2",
    title: "Erstgespräch & Ziele",
    text: "Wir lernen uns kennen und legen Ihre Therapieziele gemeinsam fest.",
  },
  {
    nr: "3",
    title: "Therapieplan",
    text: "Auf dieser Grundlage entsteht ein Plan, der zu Ihnen und Ihrem Alltag passt.",
  },
  {
    nr: "4",
    title: "Fortschritte",
    text: "Schritt für Schritt arbeiten wir an mehr Selbstständigkeit – und passen den Weg immer wieder an.",
  },
];

export const faqs = [
  {
    q: "Brauche ich eine ärztliche Verordnung?",
    a: "Ja. Ergotherapie ist ein Heilmittel und wird auf ärztliche Verordnung (Heilmittelverordnung) erbracht. Ausstellen können sie Ihre Haus- und Fachärztinnen und -ärzte.",
  },
  {
    q: "Wer übernimmt die Kosten?",
    a: "Die gesetzlichen Krankenkassen übernehmen die Kosten der verordneten Behandlung. Versicherte leisten in der Regel eine Zuzahlung von 10 % der Behandlungskosten plus 10 € je Verordnung. Kinder und Jugendliche sind zuzahlungsfrei.",
  },
  {
    q: "Sind Hausbesuche möglich?",
    a: "Ja. Wenn Ihre Ärztin oder Ihr Arzt einen Hausbesuch verordnet, kommen wir zu Ihnen nach Hause.",
  },
  {
    q: "Ab wann kann ich einen Termin vereinbaren?",
    a: "Ab sofort. Rufen Sie uns an oder nutzen Sie unser Anfrageformular – wir melden uns bei Ihnen.",
  },
  {
    q: "Was bringe ich zum ersten Termin mit?",
    a: "Bitte bringen Sie Ihre Heilmittelverordnung und Ihre Versichertenkarte mit, außerdem – falls vorhanden – ärztliche Befunde oder Berichte.",
  },
  {
    q: "Wie werden die Therapieziele festgelegt?",
    a: "Gemeinsam mit Ihnen. Im Erstgespräch besprechen wir, was Ihnen im Alltag wichtig ist, und richten die Therapie individuell danach aus.",
  },
];

export const mottos = [
  "Vielfalt verbindet.",
  "Individuell, kompetent und mit Herz.",
  "Gemeinsam mehr erreichen.",
  "Jedes Kind ist einzigartig!",
  "Stärken entdecken. Wege finden.",
  "Wir freuen uns auf Sie!",
];
