import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  AccentHeadline,
  ArchImage,
  Counter,
  CtaBand,
  Eyebrow,
  FaqList,
  PillLink,
  Reveal,
} from "@/components/site/bits";
import { SiteLayout } from "@/components/site/SiteLayout";
import { faqs, images, mottos, specialties, steps } from "@/lib/site-content";
import { formatDate, useSiteData } from "@/lib/site-store";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ergotherapie Pieper – Ganzheitliche Ergotherapie in Buxtehude" },
      {
        name: "description",
        content:
          "Vielfalt verbindet: Ergotherapie für jedes Lebensalter in Buxtehude. Praxiseröffnung 01.01.2027, Bahnhofstraße 40 – Termine ab sofort.",
      },
      { property: "og:title", content: "Ergotherapie Pieper – Vielfalt verbindet" },
      {
        property: "og:description",
        content:
          "Ganzheitliche Ergotherapie für jedes Lebensalter in Buxtehude. Individuell, kompetent und mit Herz.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Hero() {
  const { content } = useSiteData();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section ref={ref} className="grain bg-hero text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 pb-28 pt-14 md:px-10 lg:grid-cols-12 lg:gap-10 lg:pb-36 lg:pt-20">
        <div className="lg:col-span-7 lg:pt-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="inline-flex items-center gap-3 rounded-full border border-cream/25 px-5 py-2.5 text-[0.8rem] tracking-wide text-cream/90">
              <span className="size-2 shrink-0 rounded-full bg-orange" />
              Praxiseröffnung 01.01.2027 – Termine ab sofort
            </p>
            <h1 className="mt-10 text-[clamp(3.4rem,9.5vw,8.5rem)] leading-[0.95]">
              <AccentHeadline text={content.heroHeadline} />
            </h1>
            <p className="mt-9 max-w-xl text-xl leading-relaxed text-cream/80 md:text-2xl">
              {content.heroSubline}
            </p>
            <div className="mt-12 flex flex-wrap gap-4">
              <PillLink to="/kontakt">Termin anfragen</PillLink>
              <PillLink to="/fachbereiche" variant="light">
                Fachbereiche entdecken
              </PillLink>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none lg:pl-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div style={{ y }}>
            <ArchImage
              src={images.hero}
              alt="Eine Therapeutin führt behutsam die Hand eines Patienten"
              priority
              className="aspect-[3/4]"
            />
          </motion.div>
          <div className="absolute -left-2 bottom-10 max-w-[13rem] rounded-2xl bg-blush px-6 py-5 text-primary shadow-soft lg:left-0">
            <p className="font-display text-xl italic leading-tight">
              Individuell, kompetent und mit Herz.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Vielfalt verbindet", "Praxiseröffnung 01.01.2027", "Termine ab sofort"];
  const row = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-y border-primary/10 bg-blush py-5 text-primary" aria-hidden>
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={i} className="flex items-center font-display text-2xl italic">
                <span className="px-8">{t}</span>
                <span className="text-orange">✺</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Intro() {
  return (
    <section className="mx-auto grid max-w-7xl gap-20 px-6 py-28 md:px-10 lg:grid-cols-12 lg:gap-10 lg:py-40">
      <Reveal className="relative lg:col-span-5">
        <ArchImage
          src={images.raum}
          alt="Heller Therapieraum mit rundem Holztisch und Regal voller Therapiematerial"
          className="aspect-[4/5] w-[82%]"
          frame="magenta"
        />
        <div className="absolute -bottom-12 right-0 w-[48%] overflow-hidden rounded-2xl border-[6px] border-background shadow-soft">
          <img
            src={images.material}
            alt="Therapiematerial aus Holz in einem Regal"
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </Reveal>

      <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
        <Reveal>
          <Eyebrow className="text-magenta">Die Praxis</Eyebrow>
          <h2 className="mt-8 text-[clamp(2.4rem,5vw,4.25rem)] text-primary">
            Individuell, kompetent und <em className="italic text-orange">mit Herz</em>
          </h2>
          <p className="mt-9 text-xl leading-relaxed text-foreground/85">
            Wir unterstützen Sie dabei, Alltagsfähigkeiten zu erhalten, wiederzuerlangen oder zu
            verbessern – für mehr Lebensqualität, Selbstständigkeit und Teilhabe.
          </p>
          <p className="mt-5 text-muted-foreground">
            Ganzheitliche Ergotherapie für jedes Lebensalter – vom Kindergartenkind bis ins hohe
            Alter. Gemeinsam mehr erreichen.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-primary/15 pt-10">
            <div>
              <dt className="font-display text-5xl text-primary md:text-6xl">
                <Counter to={6} />
              </dt>
              <dd className="mt-3 text-sm text-muted-foreground">Fachbereiche</dd>
            </div>
            <div>
              <dt className="font-display text-5xl italic text-primary md:text-6xl">jedes</dt>
              <dd className="mt-3 text-sm text-muted-foreground">Lebensalter</dd>
            </div>
            <div>
              <dt className="font-display text-5xl text-primary md:text-6xl">
                <Counter to={100} suffix=" %" />
              </dt>
              <dd className="mt-3 text-sm text-muted-foreground">individuell</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Specialties() {
  return (
    <section className="grain bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 lg:py-40">
        <Reveal className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow className="text-blush">Unsere Fachbereiche</Eyebrow>
            <h2 className="mt-8 text-[clamp(2.4rem,5.5vw,4.75rem)]">
              Sechs Wege zu mehr <em className="brush italic">Selbstständigkeit</em>
            </h2>
          </div>
          <p className="self-end text-cream/75 lg:col-span-4 lg:col-start-9">
            So vielfältig wie die Menschen, die zu uns kommen: Jeder Fachbereich hat seinen eigenen
            Schwerpunkt – und sein eigenes Motto.
          </p>
        </Reveal>

        <div className="mt-20 border-b border-cream/15">
          {specialties.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.04}>
              <Link
                to="/fachbereiche"
                hash={s.slug}
                className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-6 gap-y-4 border-t border-cream/15 py-9 transition-colors duration-500 hover:bg-cream/[0.04] md:grid-cols-[7.5rem_minmax(0,1.1fr)_minmax(0,1fr)_6rem_auto] md:gap-x-10 md:py-11"
              >
                <span className="font-display text-5xl italic leading-none text-orange md:text-7xl">
                  {s.nr}
                </span>
                <div className="min-w-0 transition-transform duration-500 group-hover:translate-x-2">
                  <h3 className="text-3xl md:text-5xl">{s.title}</h3>
                  <p className="mt-3 font-display text-lg italic text-blush">„{s.motto}“</p>
                </div>
                <p className="col-span-2 text-[0.95rem] text-cream/70 md:col-span-1">{s.short}</p>
                <div className="arch hidden h-28 w-24 md:block">
                  <img
                    src={s.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="hidden size-7 text-cream/50 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange md:block"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const offsets = ["lg:mt-0", "lg:mt-14", "lg:mt-28", "lg:mt-42"];
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 md:px-10 lg:py-40">
      <Reveal>
        <Eyebrow className="text-magenta">Ablauf</Eyebrow>
        <h2 className="mt-8 max-w-3xl text-[clamp(2.4rem,5vw,4.25rem)] text-primary">
          So läuft Ihre <em className="italic text-orange">Therapie</em>
        </h2>
      </Reveal>
      <ol className="mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {steps.map((s, i) => (
          <li key={s.nr} className={offsets[i] ?? ""}>
            <Reveal delay={i * 0.12}>
              <div className="flex items-baseline gap-4 border-b border-primary/20 pb-5">
                <span className="font-display text-7xl italic leading-none text-primary/25">
                  {s.nr}
                </span>
                <span className="h-px flex-1 bg-orange" />
              </div>
              <h3 className="mt-6 text-2xl text-primary">{s.title}</h3>
              <p className="mt-3 text-[0.95rem] text-muted-foreground">{s.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Costs() {
  return (
    <section className="bg-blush text-primary">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:px-10 lg:grid-cols-12 lg:py-32">
        <Reveal className="lg:col-span-5">
          <Eyebrow className="text-magenta">Verordnung & Kosten</Eyebrow>
          <p className="mt-8 font-display text-[clamp(3.2rem,8vw,6.5rem)] leading-none">
            10 % <em className="italic text-magenta">+</em> 10 €
          </p>
          <p className="mt-5 text-primary/75">
            Zuzahlung in der Regel je Verordnung – Kinder und Jugendliche sind zuzahlungsfrei.
          </p>
        </Reveal>
        <Reveal delay={0.12} className="lg:col-span-6 lg:col-start-7">
          <ul className="divide-y divide-primary/15 border-y border-primary/15">
            {[
              "Behandlung auf ärztliche Verordnung (Heilmittelverordnung) durch Haus- und Fachärzte",
              "Kostenübernahme durch die gesetzlichen Krankenkassen",
              "Therapieziele werden gemeinsam festgelegt",
              "Hausbesuche nach Verordnung möglich",
            ].map((t) => (
              <li key={t} className="flex gap-5 py-5">
                <span className="mt-3 h-px w-8 shrink-0 bg-orange" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <PillLink to="/verordnung-kosten" variant="outline">
              Alles zu Verordnung & Kosten
            </PillLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function News() {
  const { news } = useSiteData();
  if (news.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 md:px-10 lg:py-36">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Eyebrow className="text-magenta">Neuigkeiten</Eyebrow>
          <h2 className="mt-8 text-[clamp(2.2rem,4.5vw,3.75rem)] text-primary">
            Aktuelles aus der <em className="italic text-orange">Praxis</em>
          </h2>
        </Reveal>
        <div className="lg:col-span-7 lg:col-start-6">
          {news.map((n, i) => (
            <Reveal key={n.id} delay={i * 0.08}>
              <article className="grid gap-3 border-t border-primary/15 py-9 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-8">
                <time dateTime={n.date} className="pt-1.5 text-sm tracking-wide text-magenta">
                  {formatDate(n.date)}
                </time>
                <div>
                  <h3 className="text-2xl text-primary md:text-3xl">{n.title}</h3>
                  <p className="mt-3 text-muted-foreground">{n.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutTeaser() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % mottos.length), 4500);
    return () => window.clearInterval(id);
  }, [playing, reduce]);

  return (
    <section className="grain bg-magenta text-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 md:px-10 lg:grid-cols-12 lg:py-36">
        <Reveal className="lg:col-span-7">
          <Eyebrow className="text-blush">Über die Praxis</Eyebrow>
          <div className="mt-8 flex min-h-[11rem] items-center md:min-h-[14rem]" aria-live="off">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.7 }}
                className="font-display text-[clamp(2.4rem,5.5vw,4.75rem)] italic leading-[1.05]"
              >
                „{mottos[index]}“
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="mt-6 flex items-center gap-5">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Wechsel der Leitsätze anhalten" : "Wechsel der Leitsätze fortsetzen"}
              className="grid size-10 place-items-center rounded-full border border-cream/40 transition-colors hover:bg-cream hover:text-magenta"
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <div className="flex gap-2" aria-hidden>
              {mottos.map((m, i) => (
                <span
                  key={m}
                  className={`h-px w-8 transition-colors duration-500 ${i === index ? "bg-orange" : "bg-cream/30"}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-10 max-w-xl text-cream/80">
            Eine neue Praxis im Herzen von Buxtehude – mit Zeit für Sie, einem offenen Ohr und
            Therapie, die sich an Ihrem Alltag orientiert.
          </p>
          <div className="mt-9">
            <PillLink to="/ueber-die-praxis" variant="light">
              Die Praxis kennenlernen
            </PillLink>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="mx-auto w-full max-w-xs lg:col-span-4 lg:col-start-9 lg:max-w-none">
          <ArchImage
            src={images.empfang}
            alt="Wartebereich mit zwei Korbsesseln und Trockenblumen"
            className="aspect-[4/5]"
            frame="cream"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="mx-auto grid max-w-7xl gap-14 px-6 py-28 md:px-10 lg:grid-cols-12 lg:py-40">
      <Reveal className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <Eyebrow className="text-magenta">Häufige Fragen</Eyebrow>
          <h2 className="mt-8 text-[clamp(2.2rem,4.5vw,3.75rem)] text-primary">
            Gut zu <em className="italic text-orange">wissen</em>
          </h2>
          <p className="mt-6 text-muted-foreground">
            Ihre Frage ist nicht dabei? Rufen Sie uns gerne an.
          </p>
        </div>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
        <FaqList items={faqs} />
      </Reveal>
    </section>
  );
}

function Index() {
  return (
    <SiteLayout>
      <Hero />
      <Marquee />
      <Intro />
      <Specialties />
      <Process />
      <Costs />
      <News />
      <AboutTeaser />
      <Faq />
      <CtaBand />
    </SiteLayout>
  );
}
