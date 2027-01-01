import { createFileRoute } from "@tanstack/react-router";

import { ArchImage, CtaBand, Eyebrow, PageHero, PillLink, Reveal } from "@/components/site/bits";
import { SiteLayout } from "@/components/site/SiteLayout";
import { specialties } from "@/lib/site-content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/fachbereiche")({
  head: () => ({
    meta: [
      { title: "Fachbereiche – Ergotherapie Pieper Buxtehude" },
      {
        name: "description",
        content:
          "Handtherapie, Pädiatrie, Geriatrie, Orthopädie, Neurologie und Psychiatrie: die sechs Fachbereiche der Ergotherapie Pieper in Buxtehude.",
      },
      { property: "og:title", content: "Fachbereiche – Ergotherapie Pieper" },
      {
        property: "og:description",
        content: "Sechs Fachbereiche, ein Ziel: mehr Selbstständigkeit und Lebensqualität im Alltag.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FachbereichePage,
});

function FachbereichePage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Fachbereiche"
        title="Ergotherapie für"
        accent="jedes Lebensalter"
        lead="Sechs Fachbereiche, ein gemeinsames Ziel: Alltagsfähigkeiten erhalten, wiedererlangen oder verbessern – für mehr Lebensqualität, Selbstständigkeit und Teilhabe."
      />

      <nav aria-label="Fachbereiche" className="border-b border-primary/10 bg-background">
        <ul className="mx-auto flex max-w-7xl flex-wrap gap-2 px-6 py-6 md:px-10">
          {specialties.map((s) => (
            <li key={s.slug}>
              <a
                href={`#${s.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-primary/20 px-4 py-2 text-sm text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <span className="font-display italic text-orange">{s.nr}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {specialties.map((s, i) => {
        const dark = i % 2 === 1;
        return (
          <section
            key={s.slug}
            id={s.slug}
            className={cn(
              "scroll-mt-20",
              dark ? "grain bg-primary text-primary-foreground" : "bg-background",
            )}
          >
            <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 md:px-10 lg:grid-cols-12 lg:gap-10 lg:py-36">
              <Reveal
                className={cn(
                  "mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none",
                  dark ? "lg:order-2 lg:col-start-8" : "",
                )}
              >
                <ArchImage
                  src={s.image}
                  alt={s.imageAlt}
                  className="aspect-[4/5]"
                  frame={dark ? "cream" : "orange"}
                />
              </Reveal>

              <Reveal
                delay={0.1}
                className={cn("relative lg:col-span-6", dark ? "lg:order-1" : "lg:col-start-7")}
              >
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -top-16 right-0 select-none font-display text-[11rem] italic leading-none md:text-[15rem]",
                    dark ? "text-cream/[0.07]" : "text-primary/[0.07]",
                  )}
                >
                  {s.nr}
                </span>
                <Eyebrow className={dark ? "text-blush" : "text-magenta"}>Fachbereich {s.nr}</Eyebrow>
                <h2 className={cn("mt-7 text-[clamp(2.6rem,6vw,5rem)]", dark ? "" : "text-primary")}>
                  {s.title}
                </h2>
                <p
                  className={cn(
                    "mt-5 font-display text-2xl italic md:text-3xl",
                    dark ? "text-orange" : "text-magenta",
                  )}
                >
                  „{s.motto}“
                </p>
                <p className={cn("mt-8 text-lg", dark ? "text-cream/80" : "text-foreground/85")}>
                  {s.description}
                </p>
                {s.quote && (
                  <p
                    className={cn(
                      "mt-6 border-l-2 border-orange pl-5 font-display text-xl italic",
                      dark ? "text-blush" : "text-primary",
                    )}
                  >
                    {s.quote}
                  </p>
                )}

                <h3
                  className={cn(
                    "mt-12 font-sans text-xs uppercase tracking-[0.22em]",
                    dark ? "text-cream/55" : "text-muted-foreground",
                  )}
                >
                  Typische Anlässe
                </h3>
                <ul
                  className={cn(
                    "mt-5 divide-y border-y",
                    dark ? "divide-cream/15 border-cream/15" : "divide-primary/15 border-primary/15",
                  )}
                >
                  {s.anlaesse.map((a) => (
                    <li key={a} className="flex gap-4 py-3.5 text-[0.95rem]">
                      <span className="mt-3 h-px w-6 shrink-0 bg-orange" />
                      {a}
                    </li>
                  ))}
                </ul>

                <div className="mt-10">
                  <PillLink to="/kontakt" variant={dark ? "solid" : "outline"}>
                    Termin für {s.title} anfragen
                  </PillLink>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      <CtaBand />
    </SiteLayout>
  );
}
