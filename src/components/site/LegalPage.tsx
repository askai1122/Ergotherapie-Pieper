import type { ReactNode } from "react";

import { PageHero } from "./bits";
import { SiteLayout } from "./SiteLayout";

export function LegalPage({
  title,
  accent,
  lead,
  children,
}: {
  title: string;
  accent: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <SiteLayout>
      <PageHero eyebrow="Rechtliches" title={title} accent={accent} lead={lead} />
      <section className="mx-auto max-w-3xl px-6 py-24 md:px-10 lg:py-32">
        <div className="space-y-12 [&_h2]:text-3xl [&_h2]:text-primary [&_p]:mt-4 [&_p]:text-foreground/85 [&_a]:text-magenta [&_a]:underline [&_a]:underline-offset-4">
          {children}
        </div>
      </section>
    </SiteLayout>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md bg-blush px-2 py-0.5 text-[0.9em] text-primary">[{children}]</span>
  );
}
