import { Link, type LinkProps } from "@tanstack/react-router";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { telHref, useSiteData } from "@/lib/site-store";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("eyebrow", className)}>{children}</span>;
}

type PillVariant = "solid" | "outline" | "light";

export function pillClass(variant: PillVariant = "solid", className?: string) {
  return cn(
    "group inline-flex items-center justify-center gap-3 rounded-full px-7 py-3.5 text-[0.95rem] font-medium leading-none transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange disabled:opacity-60",
    variant === "solid" && "bg-orange text-orange-foreground hover:-translate-y-0.5 hover:shadow-soft",
    variant === "outline" &&
      "border border-primary/30 text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground",
    variant === "light" && "border border-cream/40 text-cream hover:bg-cream hover:text-primary",
    className,
  );
}

export function PillArrow() {
  return (
    <ArrowRight
      aria-hidden
      className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
    />
  );
}

export function PillLink({
  to,
  hash,
  variant = "solid",
  className,
  children,
}: {
  to: NonNullable<LinkProps["to"]>;
  hash?: string;
  variant?: PillVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link to={to} {...(hash ? { hash } : {})} className={pillClass(variant, className)}>
      {children}
      <PillArrow />
    </Link>
  );
}

/** Arch-masked photo with an offset fine-line frame. */
export function ArchImage({
  src,
  alt,
  className,
  priority = false,
  frame = "orange",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  frame?: "orange" | "cream" | "magenta";
}) {
  return (
    <div className={cn("group/arch relative", className)}>
      <div
        aria-hidden
        className={cn(
          "arch absolute inset-0 translate-x-4 translate-y-4 border",
          frame === "orange" && "border-orange/70",
          frame === "cream" && "border-cream/40",
          frame === "magenta" && "border-magenta/40",
        )}
      />
      <div className="arch relative h-full w-full bg-muted">
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          {...(priority ? { fetchPriority: "high" as const } : {})}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover/arch:scale-105"
        />
      </div>
    </div>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

/** Headline with the last word set as italic orange accent. */
export function AccentHeadline({ text }: { text: string }) {
  const words = text.trim().split(/\s+/);
  const last = words.pop() ?? "";
  return (
    <>
      {words.join(" ")} <em className="font-normal italic text-orange">{last}</em>
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  accent,
  lead,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  lead: string;
}) {
  return (
    <section className="grain bg-hero text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
        <Reveal>
          <Eyebrow className="text-blush">{eyebrow}</Eyebrow>
          <h1 className="mt-8 max-w-4xl text-[clamp(2.8rem,7vw,6rem)]">
            {title} <em className="italic text-orange">{accent}</em>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-cream/80 md:text-xl">{lead}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="border-t border-primary/20">
      {items.map((f, i) => (
        <AccordionItem key={f.q} value={`f${i}`} className="border-primary/20">
          <AccordionTrigger className="gap-6 py-7 font-display text-xl font-normal text-primary hover:no-underline md:text-2xl [&>svg]:size-5 [&>svg]:text-orange">
            {f.q}
          </AccordionTrigger>
          <AccordionContent className="max-w-2xl pb-8 text-base leading-relaxed text-muted-foreground">
            {f.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function CtaBand() {
  const { content } = useSiteData();
  return (
    <section className="grain bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-28 text-center md:px-10 md:py-36">
        <Reveal>
          <Eyebrow className="text-blush">Termine ab sofort</Eyebrow>
          <h2 className="mx-auto mt-8 max-w-3xl text-[clamp(2.4rem,5.5vw,4.5rem)]">
            Wir freuen uns <em className="brush italic">auf Sie!</em>
          </h2>
          <a
            href={telHref(content.phone)}
            className="mt-12 block font-display text-[clamp(2.6rem,9vw,7.5rem)] leading-none tracking-tight text-cream transition-colors duration-300 hover:text-orange"
          >
            {content.phone}
          </a>
          <p className="mx-auto mt-8 max-w-xl text-cream/75">
            Rufen Sie uns an oder schreiben Sie uns – wir finden gemeinsam einen passenden Termin.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <PillLink to="/kontakt">Termin anfragen</PillLink>
            <a href={`mailto:${content.email}`} className={pillClass("light")}>
              E-Mail schreiben
              <PillArrow />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
