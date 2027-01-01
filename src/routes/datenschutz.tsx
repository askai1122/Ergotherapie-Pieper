import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, Placeholder } from "@/components/site/LegalPage";
import { telHref, useSiteData } from "@/lib/site-store";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutz – Ergotherapie Pieper" },
      { name: "description", content: "Datenschutzhinweise der Ergotherapie Pieper in Buxtehude." },
      { property: "og:title", content: "Datenschutz – Ergotherapie Pieper" },
      { property: "og:description", content: "So gehen wir mit Ihren Daten um." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DatenschutzPage,
});

function DatenschutzPage() {
  const { content } = useSiteData();
  return (
    <LegalPage
      title="Daten"
      accent="schutz"
      lead="Platzhalter für die Demo-Website. Bitte vor Veröffentlichung rechtlich prüfen und vervollständigen."
    >
      <div>
        <h2>Verantwortliche Stelle</h2>
        <p>
          Ergotherapie Pieper, {content.street}, {content.city}
          <br />
          Telefon: <a href={telHref(content.phone)}>{content.phone}</a> · E-Mail:{" "}
          <a href={`mailto:${content.email}`}>{content.email}</a>
        </p>
      </div>
      <div>
        <h2>Terminanfragen in dieser Demo</h2>
        <p>
          In dieser Demo-Version werden Angaben aus dem Anfrageformular ausschließlich im Speicher
          Ihres eigenen Browsers abgelegt und nicht an einen Server übertragen.
        </p>
      </div>
      <div>
        <h2>Schriftarten</h2>
        <p>
          Diese Website lädt Schriftarten von Google Fonts. Dabei wird Ihre IP-Adresse an Google
          übertragen. <Placeholder>Rechtsgrundlage und Hinweise ergänzen oder Schriften lokal einbinden</Placeholder>
        </p>
      </div>
      <div>
        <h2>Ihre Rechte</h2>
        <p>
          Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der
          Verarbeitung Ihrer Daten. <Placeholder>Vollständige Datenschutzerklärung ergänzen</Placeholder>
        </p>
      </div>
    </LegalPage>
  );
}
