import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import { z } from "zod";

import { Eyebrow, PageHero, PillArrow, Reveal, pillClass } from "@/components/site/bits";
import { SiteLayout } from "@/components/site/SiteLayout";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, fachbereichOptions } from "@/lib/site-content";
import { addInquiry, telHref, updateSite, useSiteData } from "@/lib/site-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: "Kontakt & Termin anfragen – Ergotherapie Pieper Buxtehude" },
      {
        name: "description",
        content:
          "Termin anfragen bei Ergotherapie Pieper: Bahnhofstraße 40, 21614 Buxtehude, Tel. 01520 9131833. Termine ab sofort vereinbar.",
      },
      { property: "og:title", content: "Kontakt – Ergotherapie Pieper" },
      {
        property: "og:description",
        content: "Rufen Sie uns an oder senden Sie uns Ihre Terminanfrage. Wir freuen uns auf Sie!",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: KontaktPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Bitte geben Sie Ihren Namen an.").max(100),
  phone: z.string().trim().min(5, "Bitte geben Sie eine Telefonnummer an.").max(40),
  email: z
    .string()
    .trim()
    .max(255)
    .refine((v) => v === "" || z.email().safeParse(v).success, "Bitte prüfen Sie die E-Mail-Adresse."),
  fachbereich: z.string().min(1, "Bitte wählen Sie einen Fachbereich."),
  verordnung: z.enum(["ja", "nein"], { error: "Bitte wählen Sie aus." }),
  zeiten: z.string().trim().max(300),
  nachricht: z.string().trim().max(2000),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

function Field({
  id,
  label,
  error,
  ...props
}: { id: string; label: string; error?: string | undefined } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <div className="relative">
        <input
          id={id}
          placeholder=" "
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="peer w-full border-0 border-b border-input bg-transparent pb-3 pt-7 text-lg text-foreground outline-hidden transition-colors focus:border-magenta aria-invalid:border-destructive"
          {...props}
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-0 top-7 origin-left text-muted-foreground transition-all duration-300 peer-focus:top-1 peer-focus:text-xs peer-focus:tracking-wide peer-focus:text-magenta peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:tracking-wide"
        >
          {label}
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function Chips({
  legend,
  options,
  value,
  onChange,
  error,
}: {
  legend: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  error?: string | undefined;
}) {
  return (
    <fieldset>
      <legend className="text-sm text-muted-foreground">{legend}</legend>
      <div className="mt-4 flex flex-wrap gap-2.5" role="radiogroup" aria-label={legend}>
        {options.map((o) => {
          const active = value === o;
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(o)}
              className={cn(
                "rounded-full border px-5 py-2.5 text-[0.9rem] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-primary/25 text-primary hover:border-primary",
              )}
            >
              {o}
            </button>
          );
        })}
      </div>
      {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
    </fieldset>
  );
}

const empty = {
  name: "",
  phone: "",
  email: "",
  fachbereich: "",
  verordnung: "",
  zeiten: "",
  nachricht: "",
};

function InquiryForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sentName, setSentName] = useState<string | null>(null);

  const set = (key: keyof typeof empty) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Errors | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    updateSite((d) => addInquiry(d, result.data, crypto.randomUUID(), new Date().toISOString()));
    setSentName(result.data.name);
    setForm(empty);
  }

  return (
    <AnimatePresence mode="wait">
      {sentName ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-blush px-8 py-14 text-primary md:px-14"
          role="status"
        >
          <span className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground">
            <Check className="size-6" />
          </span>
          <h2 className="mt-8 text-4xl md:text-5xl">
            Vielen Dank, <em className="italic text-magenta">{sentName}!</em>
          </h2>
          <p className="mt-5 max-w-lg text-lg text-primary/80">
            Ihre Anfrage ist bei uns eingegangen. Wir melden uns so bald wie möglich bei Ihnen, um
            einen passenden Termin zu finden. Wir freuen uns auf Sie!
          </p>
          <button type="button" onClick={() => setSentName(null)} className={pillClass("outline", "mt-9")}>
            Weitere Anfrage senden
            <PillArrow />
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={onSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="space-y-10"
        >
          <div className="grid gap-8 md:grid-cols-2">
            <Field
              id="name"
              label="Ihr Name *"
              autoComplete="name"
              maxLength={100}
              value={form.name}
              onChange={(e) => set("name")(e.target.value)}
              error={errors.name}
            />
            <Field
              id="phone"
              label="Telefon *"
              type="tel"
              autoComplete="tel"
              maxLength={40}
              value={form.phone}
              onChange={(e) => set("phone")(e.target.value)}
              error={errors.phone}
            />
          </div>
          <Field
            id="email"
            label="E-Mail (optional)"
            type="email"
            autoComplete="email"
            maxLength={255}
            value={form.email}
            onChange={(e) => set("email")(e.target.value)}
            error={errors.email}
          />
          <Chips
            legend="Fachbereich *"
            options={fachbereichOptions}
            value={form.fachbereich}
            onChange={set("fachbereich")}
            error={errors.fachbereich}
          />
          <Chips
            legend="Liegt bereits eine Verordnung vor? *"
            options={["ja", "nein"]}
            value={form.verordnung}
            onChange={set("verordnung")}
            error={errors.verordnung}
          />
          <Field
            id="zeiten"
            label="Wunschzeiten, z. B. dienstags nachmittags"
            maxLength={300}
            value={form.zeiten}
            onChange={(e) => set("zeiten")(e.target.value)}
            error={errors.zeiten}
          />
          <div>
            <label htmlFor="nachricht" className="text-sm text-muted-foreground">
              Ihre Nachricht
            </label>
            <textarea
              id="nachricht"
              rows={4}
              maxLength={2000}
              value={form.nachricht}
              onChange={(e) => set("nachricht")(e.target.value)}
              className="mt-3 w-full resize-y rounded-2xl border border-input bg-card px-5 py-4 text-lg outline-hidden transition-colors focus:border-magenta"
            />
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <button type="submit" className={pillClass("solid")}>
              Anfrage senden
              <PillArrow />
            </button>
            <p className="text-sm text-muted-foreground">* Pflichtangaben</p>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function KontaktPage() {
  const { content } = useSiteData();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${content.street}, ${content.city}`,
  )}`;

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Kontakt"
        title="Termin"
        accent="anfragen"
        lead="Termine sind ab sofort vereinbar. Schreiben Sie uns ein paar Zeilen oder rufen Sie uns an – wir freuen uns auf Sie!"
      />

      <section className="mx-auto grid max-w-7xl gap-20 px-6 py-24 md:px-10 lg:grid-cols-12 lg:gap-10 lg:py-36">
        <Reveal className="lg:col-span-7">
          <Eyebrow className="text-magenta">Anfrageformular</Eyebrow>
          <h2 className="mb-12 mt-8 text-[clamp(2.2rem,4.5vw,3.5rem)] text-primary">
            Erzählen Sie uns kurz, <em className="italic text-orange">worum es geht</em>
          </h2>
          <InquiryForm />
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
          <div className="divide-y divide-primary/15 border-y border-primary/15">
            <a href={telHref(content.phone)} className="group flex items-start gap-5 py-7">
              <Phone className="mt-1.5 size-5 shrink-0 text-orange" />
              <span>
                <span className="block text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Telefon
                </span>
                <span className="mt-1 block font-display text-3xl text-primary transition-colors group-hover:text-magenta">
                  {content.phone}
                </span>
              </span>
            </a>
            <a href={`mailto:${content.email}`} className="group flex items-start gap-5 py-7">
              <Mail className="mt-1.5 size-5 shrink-0 text-orange" />
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  E-Mail
                </span>
                <span className="mt-1 block break-all text-primary transition-colors group-hover:text-magenta">
                  {content.email}
                </span>
              </span>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start gap-5 py-7"
            >
              <Instagram className="mt-1.5 size-5 shrink-0 text-orange" />
              <span>
                <span className="block text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Instagram
                </span>
                <span className="mt-1 block text-primary transition-colors group-hover:text-magenta">
                  {INSTAGRAM_HANDLE}
                </span>
              </span>
            </a>
            <div className="flex items-start gap-5 py-7">
              <MapPin className="mt-1.5 size-5 shrink-0 text-orange" />
              <address className="not-italic">
                <span className="block text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Adresse
                </span>
                <span className="mt-1 block text-primary">
                  Ergotherapie Pieper
                  <br />
                  {content.street}
                  <br />
                  {content.city}
                </span>
              </address>
            </div>
          </div>

          <h3 className="mt-12 font-sans text-xs uppercase tracking-[0.22em] text-muted-foreground">
            Öffnungszeiten
          </h3>
          <dl className="mt-5 space-y-4">
            {content.hours.map((h) => (
              <div key={h.id} className="flex flex-wrap justify-between gap-x-6 gap-y-1">
                <dt className="text-primary">{h.day}</dt>
                <dd className="text-muted-foreground">{h.time}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28 md:px-10 lg:pb-40">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-3xl bg-blush">
            <div
              aria-hidden
              className="absolute inset-0 opacity-60 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:72px_72px]"
            />
            <div aria-hidden className="absolute -left-10 top-1/2 h-10 w-[120%] -rotate-6 bg-cream/80" />
            <div aria-hidden className="absolute left-1/3 top-0 h-full w-8 rotate-12 bg-cream/80" />
            <div className="relative flex min-h-[22rem] flex-col items-center justify-center px-6 py-16 text-center text-primary">
              <span className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft">
                <MapPin className="size-6" />
              </span>
              <p className="mt-6 font-display text-3xl md:text-4xl">
                {content.street}, <em className="italic text-magenta">{content.city}</em>
              </p>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className={pillClass("outline", "mt-8")}>
                In Google Maps öffnen
                <PillArrow />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
