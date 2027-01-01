import { Link } from "@tanstack/react-router";
import {
  Check,
  CheckCheck,
  Download,
  Inbox,
  LayoutDashboard,
  LogOut,
  Mail,
  Newspaper,
  PenLine,
  Phone,
  Plus,
  Settings,
  Trash2,
} from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { fachbereichOptions } from "@/lib/site-content";
import {
  DEFAULT_ADMIN_PASSWORD,
  checkPassword,
  countByFachbereich,
  formatDate,
  inquiriesToCsv,
  removeInquiry,
  resetSite,
  setInquiryStatus,
  updateSite,
  useSiteData,
  type Inquiry,
  type InquiryStatus,
  type NewsItem,
  type SiteContent,
  type SiteData,
} from "@/lib/site-store";
import { cn } from "@/lib/utils";

const SESSION_KEY = "ergo-pieper-admin";

const TABS = [
  { id: "uebersicht", label: "Übersicht", icon: LayoutDashboard },
  { id: "anfragen", label: "Terminanfragen", icon: Inbox },
  { id: "inhalte", label: "Inhalte bearbeiten", icon: PenLine },
  { id: "neuigkeiten", label: "Neuigkeiten", icon: Newspaper },
  { id: "einstellungen", label: "Einstellungen", icon: Settings },
] as const;

const field = "h-11 rounded-xl bg-card text-base md:text-base";

function dateTime(iso: string) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" });
}

function StatusBadge({ status }: { status: InquiryStatus }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs font-medium",
        status === "neu" && "bg-orange text-orange-foreground",
        status === "gelesen" && "bg-blush text-primary",
        status === "erledigt" && "bg-muted text-muted-foreground",
      )}
    >
      {status}
    </span>
  );
}

function Panel({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div>
      <h1 className="text-4xl text-primary md:text-5xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{intro}</p>
      <div className="mt-10">{children}</div>
    </div>
  );
}

/* ---------- Login ---------- */

function Login({ data, onSuccess }: { data: SiteData; onSuccess: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (checkPassword(data, password)) {
      window.sessionStorage.setItem(SESSION_KEY, "1");
      onSuccess();
    } else {
      setError(true);
    }
  }

  return (
    <div className="grain grid min-h-screen place-items-center bg-hero px-6 py-16">
      <form
        onSubmit={submit}
        className="w-full max-w-md rounded-3xl bg-background px-8 py-12 shadow-soft md:px-12"
      >
        <span className="grid size-14 place-items-center rounded-full bg-primary font-display text-2xl italic text-primary-foreground">
          L<span className="text-orange">P</span>
        </span>
        <h1 className="mt-8 text-4xl text-primary">
          Willkommen <em className="italic text-orange">zurück</em>
        </h1>
        <p className="mt-3 text-muted-foreground">Verwaltungsbereich der Ergotherapie Pieper.</p>

        <Label htmlFor="admin-password" className="mt-9 block text-sm text-muted-foreground">
          Passwort
        </Label>
        <Input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError(false);
          }}
          aria-invalid={error ? true : undefined}
          className={cn(field, "mt-2")}
        />
        {error && (
          <p role="alert" className="mt-2 text-sm text-destructive">
            Das Passwort ist leider nicht korrekt.
          </p>
        )}
        <button
          type="submit"
          className="mt-7 w-full rounded-full bg-orange px-7 py-3.5 font-medium text-orange-foreground transition-transform hover:-translate-y-0.5"
        >
          Anmelden
        </button>

        {data.adminPassword === DEFAULT_ADMIN_PASSWORD && (
          <p className="mt-8 rounded-2xl bg-blush px-5 py-4 text-sm text-primary">
            Demo-Hinweis: Das Passwort lautet <strong className="font-medium">pieper2027</strong>
          </p>
        )}
        <Link to="/" className="mt-6 inline-block text-sm text-magenta underline underline-offset-4">
          Zurück zur Website
        </Link>
      </form>
    </div>
  );
}

/* ---------- Übersicht ---------- */

function Overview({ data }: { data: SiteData }) {
  const neu = data.inquiries.filter((i) => i.status === "neu").length;
  const counts = countByFachbereich(data.inquiries);
  const max = Math.max(1, ...Object.values(counts));
  const recent = data.inquiries.slice(0, 5);

  return (
    <Panel title="Übersicht" intro="Alle Anfragen und Inhalte der Website auf einen Blick.">
      <div className="grid gap-5 sm:grid-cols-3">
        {[
          { label: "Neue Anfragen", value: neu, accent: true },
          { label: "Anfragen gesamt", value: data.inquiries.length, accent: false },
          { label: "Neuigkeiten online", value: data.news.length, accent: false },
        ].map((s) => (
          <div
            key={s.label}
            className={cn(
              "rounded-3xl border px-7 py-7",
              s.accent ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card",
            )}
          >
            <p className={cn("text-sm", s.accent ? "text-cream/75" : "text-muted-foreground")}>
              {s.label}
            </p>
            <p className="mt-3 font-display text-6xl leading-none" data-testid={`stat-${s.label}`}>
              {s.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card px-7 py-8">
          <h2 className="text-2xl text-primary">Anfragen je Fachbereich</h2>
          <ul className="mt-7 space-y-5">
            {fachbereichOptions.map((f) => {
              const n = counts[f] ?? 0;
              return (
                <li key={f}>
                  <div className="flex justify-between text-sm">
                    <span>{f}</span>
                    <span className="tabular-nums text-muted-foreground">{n}</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-magenta transition-all duration-700"
                      style={{ width: `${(n / max) * 100}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-3xl border border-border bg-card px-7 py-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl text-primary">Letzte Anfragen</h2>
            <Link
              to="/admin"
              search={{ tab: "anfragen" }}
              className="text-sm text-magenta underline underline-offset-4"
            >
              Alle ansehen
            </Link>
          </div>
          {recent.length === 0 ? (
            <p className="mt-7 text-muted-foreground">Noch keine Anfragen eingegangen.</p>
          ) : (
            <ul className="mt-5 divide-y divide-border">
              {recent.map((i) => (
                <li key={i.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4">
                  <div className="min-w-0">
                    <p className="truncate text-primary">{i.name}</p>
                    <p className="truncate text-sm text-muted-foreground">
                      {i.fachbereich} · {dateTime(i.createdAt)}
                    </p>
                  </div>
                  <StatusBadge status={i.status} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Panel>
  );
}

/* ---------- Terminanfragen ---------- */

function downloadCsv(inquiries: Inquiry[]) {
  const blob = new Blob(["\uFEFF" + inquiriesToCsv(inquiries)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "terminanfragen.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Inquiries({ data }: { data: SiteData }) {
  const setStatus = (id: string, status: InquiryStatus) =>
    updateSite((d) => setInquiryStatus(d, id, status));

  return (
    <Panel
      title="Terminanfragen"
      intro="Anfragen aus dem Formular der Website. Markieren Sie sie als gelesen oder erledigt und antworten Sie direkt."
    >
      <div className="mb-6 flex justify-end">
        <Button
          variant="outline"
          className="h-11 rounded-full px-6"
          disabled={data.inquiries.length === 0}
          onClick={() => downloadCsv(data.inquiries)}
        >
          <Download /> CSV exportieren
        </Button>
      </div>

      {data.inquiries.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-border px-7 py-16 text-center text-muted-foreground">
          Noch keine Anfragen eingegangen.
        </p>
      ) : (
        <ul className="space-y-5">
          {data.inquiries.map((i) => (
            <li
              key={i.id}
              data-testid="inquiry"
              className={cn(
                "rounded-3xl border bg-card px-7 py-7 transition-colors",
                i.status === "neu" ? "border-orange" : "border-border",
              )}
            >
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                <div className="min-w-0">
                  <h2 className="truncate text-2xl text-primary">{i.name}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{dateTime(i.createdAt)}</p>
                </div>
                <StatusBadge status={i.status} />
              </div>

              <dl className="mt-6 grid gap-x-8 gap-y-4 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Fachbereich</dt>
                  <dd className="mt-1">{i.fachbereich}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Verordnung</dt>
                  <dd className="mt-1">{i.verordnung === "ja" ? "liegt vor" : "noch keine"}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Kontakt</dt>
                  <dd className="mt-1 break-words">
                    {i.phone}
                    {i.email && (
                      <>
                        <br />
                        {i.email}
                      </>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Wunschzeiten</dt>
                  <dd className="mt-1">{i.zeiten || "–"}</dd>
                </div>
              </dl>
              {i.nachricht && (
                <p className="mt-6 whitespace-pre-line border-l-2 border-orange pl-5 text-foreground/85">
                  {i.nachricht}
                </p>
              )}

              <div className="mt-7 flex flex-wrap gap-2.5 border-t border-border pt-6">
                {i.status === "neu" && (
                  <Button variant="outline" className="rounded-full" onClick={() => setStatus(i.id, "gelesen")}>
                    <Check /> Als gelesen markieren
                  </Button>
                )}
                {i.status !== "erledigt" && (
                  <Button variant="outline" className="rounded-full" onClick={() => setStatus(i.id, "erledigt")}>
                    <CheckCheck /> Erledigt
                  </Button>
                )}
                {i.email ? (
                  <Button asChild className="rounded-full">
                    <a
                      href={`mailto:${i.email}?subject=${encodeURIComponent(
                        "Ihre Terminanfrage bei Ergotherapie Pieper",
                      )}`}
                    >
                      <Mail /> Per E-Mail antworten
                    </a>
                  </Button>
                ) : (
                  <Button asChild className="rounded-full">
                    <a href={`tel:${i.phone.replace(/[^\d+]/g, "")}`}>
                      <Phone /> Anrufen
                    </a>
                  </Button>
                )}
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" className="ml-auto rounded-full text-destructive">
                      <Trash2 /> Löschen
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Anfrage löschen?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Die Anfrage von {i.name} wird dauerhaft entfernt.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Abbrechen</AlertDialogCancel>
                      <AlertDialogAction onClick={() => updateSite((d) => removeInquiry(d, i.id))}>
                        Löschen
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

/* ---------- Inhalte ---------- */

function ContentEditor({ data }: { data: SiteData }) {
  const [draft, setDraft] = useState<SiteContent>(data.content);
  const set = (key: Exclude<keyof SiteContent, "hours">) => (value: string) =>
    setDraft((d) => ({ ...d, [key]: value }));

  function save(e: FormEvent) {
    e.preventDefault();
    updateSite((d) => ({ ...d, content: draft }));
    toast.success("Inhalte gespeichert – die Website ist aktualisiert.");
  }

  const text = (key: Exclude<keyof SiteContent, "hours">, label: string) => (
    <div>
      <Label htmlFor={`c-${key}`} className="text-sm text-muted-foreground">
        {label}
      </Label>
      <Input
        id={`c-${key}`}
        value={draft[key]}
        maxLength={200}
        onChange={(e) => set(key)(e.target.value)}
        className={cn(field, "mt-2")}
      />
    </div>
  );

  return (
    <Panel
      title="Inhalte bearbeiten"
      intro="Änderungen erscheinen nach dem Speichern sofort auf der Website."
    >
      <form onSubmit={save} className="space-y-8">
        <div className="space-y-6 rounded-3xl border border-border bg-card px-7 py-8">
          <h2 className="text-2xl text-primary">Startseite</h2>
          {text("heroHeadline", "Überschrift (das letzte Wort wird hervorgehoben)")}
          {text("heroSubline", "Unterzeile")}
          {text("announcement", "Hinweisleiste ganz oben (leer lassen zum Ausblenden)")}
        </div>

        <div className="space-y-6 rounded-3xl border border-border bg-card px-7 py-8">
          <h2 className="text-2xl text-primary">Kontaktdaten</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {text("phone", "Telefon")}
            {text("email", "E-Mail")}
            {text("street", "Straße und Hausnummer")}
            {text("city", "PLZ und Ort")}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card px-7 py-8">
          <h2 className="text-2xl text-primary">Öffnungszeiten</h2>
          <ul className="mt-6 space-y-3">
            {draft.hours.map((h, index) => (
              <li key={h.id} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-3">
                <Input
                  aria-label={`Tag, Zeile ${index + 1}`}
                  value={h.day}
                  maxLength={60}
                  onChange={(e) =>
                    setDraft((d) => ({
                      ...d,
                      hours: d.hours.map((x) => (x.id === h.id ? { ...x, day: e.target.value } : x)),
                    }))
                  }
                  className={field}
                />
                <Input
                  aria-label={`Zeit, Zeile ${index + 1}`}
                  value={h.time}
                  maxLength={60}
                  onChange={(e) =>
                    setDraft((d) => ({
                      ...d,
                      hours: d.hours.map((x) => (x.id === h.id ? { ...x, time: e.target.value } : x)),
                    }))
                  }
                  className={field}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-lg"
                  aria-label={`Zeile ${index + 1} entfernen`}
                  className="h-11 w-11 rounded-full text-destructive"
                  onClick={() => setDraft((d) => ({ ...d, hours: d.hours.filter((x) => x.id !== h.id) }))}
                >
                  <Trash2 />
                </Button>
              </li>
            ))}
          </ul>
          <Button
            type="button"
            variant="outline"
            className="mt-5 rounded-full"
            onClick={() =>
              setDraft((d) => ({
                ...d,
                hours: [...d.hours, { id: crypto.randomUUID(), day: "", time: "" }],
              }))
            }
          >
            <Plus /> Zeile hinzufügen
          </Button>
        </div>

        <Button type="submit" className="h-12 rounded-full px-9 text-base">
          Änderungen speichern
        </Button>
      </form>
    </Panel>
  );
}

/* ---------- Neuigkeiten ---------- */

const emptyNews = { id: "", date: "", title: "", text: "" };

function NewsEditor({ data }: { data: SiteData }) {
  const [draft, setDraft] = useState<NewsItem>(emptyNews);
  const editing = draft.id !== "";

  function save(e: FormEvent) {
    e.preventDefault();
    const title = draft.title.trim();
    const text = draft.text.trim();
    if (!title || !text) {
      toast.error("Bitte Titel und Text ausfüllen.");
      return;
    }
    const date = draft.date || new Date().toISOString().slice(0, 10);
    updateSite((d) => ({
      ...d,
      news: editing
        ? d.news.map((n) => (n.id === draft.id ? { ...draft, title, text, date } : n))
        : [{ id: crypto.randomUUID(), title, text, date }, ...d.news],
    }));
    setDraft(emptyNews);
    toast.success(editing ? "Neuigkeit aktualisiert." : "Neuigkeit veröffentlicht.");
  }

  return (
    <Panel
      title="Neuigkeiten"
      intro="Diese Meldungen erscheinen im Bereich „Neuigkeiten“ auf der Startseite."
    >
      <form onSubmit={save} className="space-y-5 rounded-3xl border border-border bg-card px-7 py-8">
        <h2 className="text-2xl text-primary">{editing ? "Neuigkeit bearbeiten" : "Neue Meldung"}</h2>
        <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_12rem]">
          <div>
            <Label htmlFor="news-title" className="text-sm text-muted-foreground">
              Titel
            </Label>
            <Input
              id="news-title"
              value={draft.title}
              maxLength={120}
              onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
              className={cn(field, "mt-2")}
            />
          </div>
          <div>
            <Label htmlFor="news-date" className="text-sm text-muted-foreground">
              Datum
            </Label>
            <Input
              id="news-date"
              type="date"
              value={draft.date}
              onChange={(e) => setDraft((d) => ({ ...d, date: e.target.value }))}
              className={cn(field, "mt-2")}
            />
          </div>
        </div>
        <div>
          <Label htmlFor="news-text" className="text-sm text-muted-foreground">
            Text
          </Label>
          <Textarea
            id="news-text"
            rows={3}
            value={draft.text}
            maxLength={600}
            onChange={(e) => setDraft((d) => ({ ...d, text: e.target.value }))}
            className="mt-2 rounded-xl bg-card text-base md:text-base"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <Button type="submit" className="h-11 rounded-full px-7">
            {editing ? "Änderungen speichern" : "Veröffentlichen"}
          </Button>
          {editing && (
            <Button type="button" variant="ghost" className="h-11 rounded-full" onClick={() => setDraft(emptyNews)}>
              Abbrechen
            </Button>
          )}
        </div>
      </form>

      <ul className="mt-8 divide-y divide-border border-y border-border">
        {data.news.length === 0 && (
          <li className="py-10 text-center text-muted-foreground">Noch keine Neuigkeiten.</li>
        )}
        {data.news.map((n) => (
          <li key={n.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 py-6">
            <div className="min-w-0">
              <p className="text-sm text-magenta">{formatDate(n.date)}</p>
              <h3 className="mt-1 text-2xl text-primary">{n.title}</h3>
              <p className="mt-2 text-muted-foreground">{n.text}</p>
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon-lg"
                className="rounded-full"
                aria-label={`„${n.title}“ bearbeiten`}
                onClick={() => setDraft(n)}
              >
                <PenLine />
              </Button>
              <Button
                variant="ghost"
                size="icon-lg"
                className="rounded-full text-destructive"
                aria-label={`„${n.title}“ löschen`}
                onClick={() => updateSite((d) => ({ ...d, news: d.news.filter((x) => x.id !== n.id) }))}
              >
                <Trash2 />
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

/* ---------- Einstellungen ---------- */

function SettingsPanel({ data }: { data: SiteData }) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [repeat, setRepeat] = useState("");

  function change(e: FormEvent) {
    e.preventDefault();
    const problem = !checkPassword(data, current)
      ? "Das aktuelle Passwort stimmt nicht."
      : next.length < 8
        ? "Das neue Passwort braucht mindestens 8 Zeichen."
        : next !== repeat
          ? "Die beiden neuen Passwörter stimmen nicht überein."
          : null;
    if (problem) {
      toast.error(problem);
      return;
    }
    updateSite((d) => ({ ...d, adminPassword: next }));
    setCurrent("");
    setNext("");
    setRepeat("");
    toast.success("Passwort geändert.");
  }

  const pw = (id: string, label: string, value: string, onChange: (v: string) => void, auto: string) => (
    <div>
      <Label htmlFor={id} className="text-sm text-muted-foreground">
        {label}
      </Label>
      <Input
        id={id}
        type="password"
        autoComplete={auto}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(field, "mt-2")}
      />
    </div>
  );

  return (
    <Panel title="Einstellungen" intro="Passwort ändern oder die Demo auf den Ausgangszustand zurücksetzen.">
      <div className="grid gap-8 lg:grid-cols-2">
        <form onSubmit={change} className="space-y-5 rounded-3xl border border-border bg-card px-7 py-8">
          <h2 className="text-2xl text-primary">Admin-Passwort ändern</h2>
          {pw("pw-current", "Aktuelles Passwort", current, setCurrent, "current-password")}
          {pw("pw-new", "Neues Passwort (mind. 8 Zeichen)", next, setNext, "new-password")}
          {pw("pw-repeat", "Neues Passwort wiederholen", repeat, setRepeat, "new-password")}
          <Button type="submit" className="h-11 rounded-full px-7">
            Passwort speichern
          </Button>
        </form>

        <div className="rounded-3xl border border-border bg-card px-7 py-8">
          <h2 className="text-2xl text-primary">Alle Daten zurücksetzen</h2>
          <p className="mt-3 text-muted-foreground">
            Setzt Inhalte, Neuigkeiten, Anfragen und das Passwort auf die Beispieldaten der Demo
            zurück.
          </p>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="mt-6 h-11 rounded-full px-7">
                Auf Ausgangszustand zurücksetzen
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Wirklich alles zurücksetzen?</AlertDialogTitle>
                <AlertDialogDescription>
                  Alle Änderungen und eingegangenen Anfragen in diesem Browser gehen verloren.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Abbrechen</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => {
                    resetSite();
                    toast.success("Die Demo wurde zurückgesetzt.");
                  }}
                >
                  Zurücksetzen
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </Panel>
  );
}

/* ---------- Shell ---------- */

export function AdminPanel({ tab }: { tab: string }) {
  const data = useSiteData();
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    setAuthed(window.sessionStorage.getItem(SESSION_KEY) === "1");
  }, []);

  if (authed === null) return <div className="min-h-screen bg-primary" />;
  if (!authed) return <Login data={data} onSuccess={() => setAuthed(true)} />;

  const active = TABS.some((t) => t.id === tab) ? tab : "uebersicht";
  const neu = data.inquiries.filter((i) => i.status === "neu").length;

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside className="grain bg-sidebar text-sidebar-foreground lg:sticky lg:top-0 lg:h-screen">
        <div className="flex h-full flex-col px-5 py-6 lg:px-6 lg:py-9">
          <div className="flex items-center gap-3 px-2">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-cream/40 font-display text-lg italic">
              L<span className="text-orange">P</span>
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-lg leading-tight">Ergotherapie Pieper</p>
              <p className="text-xs tracking-wide text-cream/55">Verwaltung</p>
            </div>
          </div>

          <nav aria-label="Admin" className="mt-6 flex gap-1.5 overflow-x-auto pb-1 lg:mt-12 lg:flex-col lg:overflow-visible">
            {TABS.map((t) => (
              <Link
                key={t.id}
                to="/admin"
                search={{ tab: t.id }}
                className={cn(
                  "flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-[0.9rem] transition-colors",
                  active === t.id
                    ? "bg-cream text-primary"
                    : "text-cream/80 hover:bg-sidebar-accent hover:text-cream",
                )}
              >
                <t.icon className="size-4 shrink-0" />
                {t.label}
                {t.id === "anfragen" && neu > 0 && (
                  <span className="ml-auto rounded-full bg-orange px-2 text-xs font-medium text-orange-foreground">
                    {neu}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          <div className="mt-6 flex gap-5 px-2 text-sm text-cream/70 lg:mt-auto lg:flex-col lg:gap-3">
            <Link to="/" className="hover:text-orange">
              Website ansehen
            </Link>
            <button
              type="button"
              className="inline-flex items-center gap-2 text-left hover:text-orange"
              onClick={() => {
                window.sessionStorage.removeItem(SESSION_KEY);
                setAuthed(false);
              }}
            >
              <LogOut className="size-4" /> Abmelden
            </button>
          </div>
        </div>
      </aside>

      <main className="min-w-0 px-6 py-12 md:px-12 lg:py-16">
        <div className="mx-auto max-w-5xl">
          {active === "uebersicht" && <Overview data={data} />}
          {active === "anfragen" && <Inquiries data={data} />}
          {active === "inhalte" && <ContentEditor key={JSON.stringify(data.content)} data={data} />}
          {active === "neuigkeiten" && <NewsEditor data={data} />}
          {active === "einstellungen" && <SettingsPanel data={data} />}
        </div>
      </main>
    </div>
  );
}
