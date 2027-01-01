import { createFileRoute } from "@tanstack/react-router";

import { CtaBand, Eyebrow, FaqList, PageHero, Reveal } from "@/components/site/bits";
import { SiteLayout } from "@/components/site/SiteLayout";
import { faqs } from "@/lib/site-content";

export const Route = createFileRoute("/verordnung-kosten")({
  head: () => ({
    meta: [
      { title: "Verordnung & Kosten – Ergotherapie Pieper Buxtehude" },
      {
        name: "description",
        content:
          "So erhalten Sie eine Heilmittelverordnung für Ergotherapie, was die Krankenkasse übernimmt und wie hoch die Zuzahlung ist.",
      },
      { property: "og:title", content: "Verordnung & Kosten – Ergotherapie Pieper" },
      {
        property: "og:description",
        content: "Heilmittelverordnung, Kostenübernahme, Zuzahlung und Hausbesuche – einfach erklärt.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: KostenPage,
});

const way = [
  {
    title: "Gespräch in der Arztpraxis",
    text: "Schildern Sie Ihrer Haus- oder Fachärztin bzw. Ihrem Arzt, was Ihnen im Alltag schwerfällt.",
  },
  {
    title: "Heilmittelverordnung erhalten",
    text: "Ist Ergotherapie medizinisch sinnvoll, erhalten Sie eine Heilmittelverordnung.",
  },
  {
    title: "Termin bei uns vereinbaren",
    text: "Melden Sie sich zeitnah bei uns – die Behandlung sollte in der Regel innerhalb von 28 Tagen nach Ausstellung beginnen.",
  },
];

function KostenPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Verordnung & Kosten"
        title="Einfach erklärt,"
        accent="gut begleitet."
        lead="Ergotherapie wird auf ärztliche Verordnung erbracht. Hier erfahren Sie, wie Sie eine Verordnung erhalten und welche Kosten auf Sie zukommen."
      />

      <section className="mx-auto max-w-7xl px-6 py-28 md:px-10 lg:py-40">
        <Reveal>
          <Eyebrow className="text-magenta">Der Weg zur Verordnung</Eyebrow>
          <h2 className="mt-8 max-w-3xl text-[clamp(2.4rem,5vw,4.25rem)] text-primary">
            In drei Schritten zur <em className="italic text-orange">Heilmittelverordnung</em>
          </h2>
        </Reveal>
        <ol className="mt-20 grid gap-12 lg:grid-cols-3 lg:gap-10">
          {way.map((w, i) => (
            <li key={w.title} className={i === 1 ? "lg:mt-16" : i === 2 ? "lg:mt-32" : ""}>
              <Reveal delay={i * 0.12}>
                <div className="flex items-baseline gap-4 border-b border-primary/20 pb-5">
                  <span className="font-display text-7xl italic leading-none text-primary/25">
                    {i + 1}
                  </span>
                  <span className="h-px flex-1 bg-orange" />
                </div>
                <h3 className="mt-6 text-2xl text-primary">{w.title}</h3>
                <p className="mt-3 text-muted-foreground">{w.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="grain bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 lg:py-36">
          <Reveal>
            <Eyebrow className="text-blush">Kosten & Zuzahlung</Eyebrow>
            <h2 className="mt-8 max-w-3xl text-[clamp(2.4rem,5.5vw,4.75rem)]">
              Was übernimmt die <em className="brush italic">Krankenkasse?</em>
            </h2>
          </Reveal>
          <div className="mt-20 grid gap-x-16 gap-y-4 lg:grid-cols-2">
            <Reveal>
              <div className="border-t border-cream/15 py-10">
                <p className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none">
                  10 % <em className="italic text-orange">+</em> 10 €
                </p>
                <h3 className="mt-6 text-2xl">Gesetzlich Versicherte</h3>
                <p className="mt-3 text-cream/75">
                  Die gesetzlichen Krankenkassen übernehmen die Kosten der verordneten Behandlung.
                  Ihre Zuzahlung beträgt in der Regel 10 % der Behandlungskosten plus 10 € je
                  Verordnung.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="border-t border-cream/15 py-10">
                <p className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none">
                  0 <em className="italic text-orange">€</em>
                </p>
                <h3 className="mt-6 text-2xl">Kinder und Jugendliche</h3>
                <p className="mt-3 text-cream/75">
                  Kinder und Jugendliche sind von der Zuzahlung befreit. Die Behandlung ist für sie
                  zuzahlungsfrei.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="border-t border-cream/15 py-10">
                <h3 className="text-2xl">Zuzahlungsbefreiung</h3>
                <p className="mt-3 text-cream/75">
                  Wer seine persönliche Belastungsgrenze erreicht hat, kann sich bei der
                  Krankenkasse von weiteren Zuzahlungen befreien lassen. Bitte bringen Sie Ihren
                  Befreiungsausweis mit.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="border-t border-cream/15 py-10">
                <h3 className="text-2xl">Privat Versicherte</h3>
                <p className="mt-3 text-cream/75">
                  Die Erstattung richtet sich nach Ihrem Tarif. Bitte klären Sie die Kostenübernahme
                  vorab mit Ihrer Versicherung.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-blush text-primary">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:px-10 lg:grid-cols-12 lg:py-32">
          <Reveal className="lg:col-span-5">
            <Eyebrow className="text-magenta">Hausbesuche</Eyebrow>
            <h2 className="mt-8 text-[clamp(2.2rem,4.5vw,3.75rem)]">
              Wir kommen auch <em className="italic text-magenta">zu Ihnen</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 lg:pt-6">
            <p className="text-xl leading-relaxed">
              Wenn der Weg in die Praxis nicht möglich ist, kann Ihre Ärztin oder Ihr Arzt einen
              Hausbesuch verordnen. Dann findet die Therapie dort statt, wo Ihr Alltag ist – bei
              Ihnen zu Hause.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-28 md:px-10 lg:grid-cols-12 lg:py-40">
        <Reveal className="lg:col-span-4">
          <Eyebrow className="text-magenta">Häufige Fragen</Eyebrow>
          <h2 className="mt-8 text-[clamp(2.2rem,4.5vw,3.75rem)] text-primary">
            Gut zu <em className="italic text-orange">wissen</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
          <FaqList items={faqs} />
        </Reveal>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
