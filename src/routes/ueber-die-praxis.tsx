import { createFileRoute } from "@tanstack/react-router";

import { ArchImage, CtaBand, Eyebrow, PageHero, PillLink, Reveal } from "@/components/site/bits";
import { SiteLayout } from "@/components/site/SiteLayout";
import { images } from "@/lib/site-content";

export const Route = createFileRoute("/ueber-die-praxis")({
  head: () => ({
    meta: [
      { title: "Über die Praxis – Ergotherapie Pieper Buxtehude" },
      {
        name: "description",
        content:
          "Gemeinsam mehr erreichen: die neue Ergotherapiepraxis Pieper in der Bahnhofstraße 40 in Buxtehude – eröffnet am 01.01.2027.",
      },
      { property: "og:title", content: "Über die Praxis – Ergotherapie Pieper" },
      {
        property: "og:description",
        content: "Eine neue Praxis in Buxtehude – individuell, kompetent und mit Herz.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    title: "Individuell",
    text: "Kein Mensch gleicht dem anderen. Ihre Therapie richtet sich nach Ihren Zielen und Ihrem Alltag.",
  },
  {
    title: "Kompetent",
    text: "Sechs Fachbereiche unter einem Dach – von der Handtherapie bis zur Psychiatrie.",
  },
  {
    title: "Mit Herz",
    text: "Wir nehmen uns Zeit, hören zu und begleiten Sie respektvoll und auf Augenhöhe.",
  },
  {
    title: "Vielfalt verbindet",
    text: "Kinder, Erwachsene, Seniorinnen und Senioren: Bei uns ist jedes Lebensalter willkommen.",
  },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Über die Praxis"
        title="Gemeinsam mehr"
        accent="erreichen."
        lead="Am 01.01.2027 eröffnet die Ergotherapiepraxis Pieper in der Bahnhofstraße 40 in Buxtehude – ein Ort für ganzheitliche Ergotherapie in jedem Lebensalter."
      />

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-28 md:px-10 lg:grid-cols-12 lg:py-40">
        <Reveal className="lg:col-span-6">
          <Eyebrow className="text-magenta">Unsere Geschichte</Eyebrow>
          <h2 className="mt-8 text-[clamp(2.4rem,5vw,4.25rem)] text-primary">
            Ein neuer Ort für <em className="italic text-orange">Ihren Alltag</em>
          </h2>
          <p className="mt-9 text-xl leading-relaxed text-foreground/85">
            Mit der Praxiseröffnung am 01.01.2027 entsteht mitten in Buxtehude eine Praxis, in der
            Vielfalt verbindet: Menschen mit ganz unterschiedlichen Anliegen finden hier
            Unterstützung.
          </p>
          <p className="mt-5 text-muted-foreground">
            Wir unterstützen Sie dabei, Alltagsfähigkeiten zu erhalten, wiederzuerlangen oder zu
            verbessern – für mehr Lebensqualität, Selbstständigkeit und Teilhabe. Die Therapieziele
            legen wir gemeinsam mit Ihnen fest.
          </p>
          <div className="mt-12 inline-flex items-baseline gap-5 border-t border-primary/15 pt-8">
            <span className="font-display text-6xl text-primary md:text-7xl">01.01.</span>
            <span className="font-display text-6xl italic text-orange md:text-7xl">2027</span>
          </div>
          <p className="mt-3 text-sm uppercase tracking-[0.22em] text-muted-foreground">
            Praxiseröffnung · Bahnhofstraße 40
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mx-auto w-full max-w-sm lg:col-span-5 lg:col-start-8 lg:max-w-none">
          <ArchImage
            src={images.raum}
            alt="Heller Therapieraum mit rundem Holztisch"
            className="aspect-[4/5]"
          />
        </Reveal>
      </section>

      <section className="grain bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 lg:py-36">
          <Reveal>
            <Eyebrow className="text-blush">Philosophie</Eyebrow>
            <h2 className="mt-8 max-w-4xl text-[clamp(2.4rem,5.5vw,4.75rem)]">
              Individuell, kompetent und <em className="brush italic">mit Herz</em>
            </h2>
          </Reveal>
          <div className="mt-20 grid gap-x-16 md:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 border-t border-cream/15 py-10">
                  <span className="font-display text-3xl italic text-orange">0{i + 1}</span>
                  <div>
                    <h3 className="text-3xl">{v.title}</h3>
                    <p className="mt-3 text-cream/75">{v.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28 md:px-10 lg:py-40">
        <Reveal className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow className="text-magenta">Räume</Eyebrow>
            <h2 className="mt-8 text-[clamp(2.4rem,5vw,4.25rem)] text-primary">
              Hell, ruhig und <em className="italic text-orange">einladend</em>
            </h2>
          </div>
          <p className="self-end text-muted-foreground lg:col-span-4 lg:col-start-9">
            Ein erster Eindruck davon, wie es sich bei uns anfühlen soll. Fotos aus den Praxisräumen
            folgen zur Eröffnung.
          </p>
        </Reveal>
        <div className="mt-16 grid gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <img
              src={images.empfang}
              alt="Wartebereich mit Korbsesseln (Symbolbild)"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7 md:pt-24">
            <img
              src={images.material}
              alt="Therapiematerial aus Holz (Symbolbild)"
              loading="lazy"
              className="aspect-[3/2] w-full rounded-2xl object-cover"
            />
            <div className="mt-10">
              <PillLink to="/kontakt" variant="outline">
                Termin anfragen
              </PillLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
