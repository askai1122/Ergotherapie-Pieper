import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, Placeholder } from "@/components/site/LegalPage";
import { telHref, useSiteData } from "@/lib/site-store";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Impressum – Ergotherapie Pieper" },
      { name: "description", content: "Impressum der Ergotherapie Pieper, Bahnhofstraße 40, 21614 Buxtehude." },
      { property: "og:title", content: "Impressum – Ergotherapie Pieper" },
      { property: "og:description", content: "Anbieterkennzeichnung der Ergotherapie Pieper in Buxtehude." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ImpressumPage,
});

function ImpressumPage() {
  const { content } = useSiteData();
  return (
    <LegalPage
      title="Impres"
      accent="sum"
      lead="Platzhalter für die Demo-Website. Bitte vor Veröffentlichung rechtlich prüfen und vervollständigen."
    >
      <div>
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          Ergotherapie Pieper
          <br />
          {content.street}
          <br />
          {content.city}
        </p>
        <p>
          Inhaberin: <Placeholder>Vor- und Nachname ergänzen</Placeholder>
        </p>
      </div>
      <div>
        <h2>Kontakt</h2>
        <p>
          Telefon: <a href={telHref(content.phone)}>{content.phone}</a>
          <br />
          E-Mail: <a href={`mailto:${content.email}`}>{content.email}</a>
        </p>
      </div>
      <div>
        <h2>Berufsbezeichnung</h2>
        <p>
          Ergotherapeutin (verliehen in der Bundesrepublik Deutschland).{" "}
          <Placeholder>Zuständige Aufsichtsbehörde und berufsrechtliche Regelungen ergänzen</Placeholder>
        </p>
      </div>
      <div>
        <h2>Umsatzsteuer</h2>
        <p>
          <Placeholder>Angaben zur Umsatzsteuer bzw. Steuerbefreiung ergänzen</Placeholder>
        </p>
      </div>
      <div>
        <h2>Hinweis zur Demo</h2>
        <p>
          Diese Website ist eine Demo, erstellt von{" "}
          <a href="https://zahriontech.com" target="_blank" rel="noreferrer">
            zahriontech.com
          </a>
          . Die Fotos sind Symbolbilder.
        </p>
      </div>
    </LegalPage>
  );
}
