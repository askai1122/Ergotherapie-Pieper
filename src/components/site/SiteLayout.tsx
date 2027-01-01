import { Link } from "@tanstack/react-router";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Instagram, Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/site-content";
import { telHref, useSiteData } from "@/lib/site-store";
import { PillLink } from "./bits";

const NAV = [
  { to: "/fachbereiche", label: "Fachbereiche" },
  { to: "/ueber-die-praxis", label: "Über die Praxis" },
  { to: "/verordnung-kosten", label: "Verordnung & Kosten" },
  { to: "/kontakt", label: "Kontakt" },
] as const;

function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full border border-current font-display text-lg italic leading-none",
        className,
      )}
    >
      L<span className="text-orange">P</span>
    </span>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-500",
        solid
          ? "border-b border-border bg-background/85 text-primary backdrop-blur-md"
          : "border-b border-transparent bg-primary text-primary-foreground",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-6 sm:gap-6 md:px-10">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <Monogram />
          <span className="truncate font-display text-[1.05rem] sm:text-xl leading-none">
            Ergotherapie <em className="italic">Pieper</em>
          </span>
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="relative text-[0.9rem] opacity-85 transition-opacity hover:opacity-100 after:absolute after:inset-x-0 after:-bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-orange after:transition-transform after:duration-300 hover:after:scale-x-100"
              activeProps={{ className: "opacity-100 after:scale-x-100" }}
            >
              {n.label}
            </Link>
          ))}
          <PillLink to="/kontakt" className="px-6 py-3">
            Termin anfragen
          </PillLink>
        </nav>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-current/30 lg:hidden"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden border-t border-border lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 pb-8 pt-4">
              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="border-b border-border py-4 font-display text-2xl"
                >
                  {n.label}
                </Link>
              ))}
              <div className="pt-6" onClick={() => setOpen(false)}>
                <PillLink to="/kontakt" className="w-full">
                  Termin anfragen
                </PillLink>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  const { content } = useSiteData();
  return (
    <footer className="grain bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-6 pb-28 pt-20 md:px-10 md:pb-12">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Monogram />
              <span className="font-display text-2xl leading-none">
                Ergotherapie <em className="italic">Pieper</em>
              </span>
            </div>
            <p className="mt-8 max-w-sm font-display text-3xl italic leading-tight text-blush">
              Individuell, kompetent und mit Herz.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm text-cream/75 transition-colors hover:text-orange"
            >
              <Instagram className="size-4" /> {INSTAGRAM_HANDLE}
            </a>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-sans text-xs uppercase tracking-[0.22em] text-cream/55">Praxis</h3>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-cream/85 transition-colors hover:text-orange">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-sans text-xs uppercase tracking-[0.22em] text-cream/55">Kontakt</h3>
            <address className="mt-5 space-y-3 text-[0.95rem] not-italic text-cream/85">
              <p>
                {content.street}
                <br />
                {content.city}
              </p>
              <p>
                <a href={telHref(content.phone)} className="transition-colors hover:text-orange">
                  {content.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${content.email}`}
                  className="break-all transition-colors hover:text-orange"
                >
                  {content.email}
                </a>
              </p>
            </address>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.22em] text-cream/55">
              Öffnungszeiten
            </h3>
            <dl className="mt-5 space-y-3 text-[0.95rem]">
              {content.hours.map((h) => (
                <div key={h.id}>
                  <dt className="text-cream/85">{h.day}</dt>
                  <dd className="text-cream/55">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/15 pt-8 text-sm text-cream/55 md:flex-row md:items-center md:justify-between">
          <p>© 2027 Ergotherapie Pieper · Buxtehude</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/impressum" className="hover:text-orange">
              Impressum
            </Link>
            <Link to="/datenschutz" className="hover:text-orange">
              Datenschutz
            </Link>
            <Link to="/admin" className="hover:text-orange">
              Admin
            </Link>
          </div>
          <p>
            Demo-Website erstellt von{" "}
            <a
              href="https://zahriontech.com"
              target="_blank"
              rel="noreferrer"
              className="text-cream/85 underline decoration-orange underline-offset-4 hover:text-orange"
            >
              zahriontech.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function DemoBadge() {
  return (
    <a
      href="https://zahriontech.com"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-4 left-4 z-40 rounded-full border border-magenta/15 bg-cream px-4 py-2 text-xs font-medium tracking-wide text-magenta shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
    >
      Demo by zahriontech.com
    </a>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const { content } = useSiteData();
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col overflow-x-clip">
        {content.announcement.trim() && (
          <div className="bg-magenta px-6 py-2.5 text-center text-[0.78rem] tracking-wide text-cream">
            {content.announcement}
          </div>
        )}
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <DemoBadge />
      </div>
    </MotionConfig>
  );
}
