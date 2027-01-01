import { useSyncExternalStore } from "react";

// All editable site data lives in the browser under this one versioned key.
export const STORAGE_KEY = "ergo-pieper-site-v1";
export const DATA_VERSION = 1;
export const DEFAULT_ADMIN_PASSWORD = "pieper2027";

export type InquiryStatus = "neu" | "gelesen" | "erledigt";

export interface Inquiry {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  fachbereich: string;
  verordnung: "ja" | "nein";
  zeiten: string;
  nachricht: string;
  status: InquiryStatus;
}

export type InquiryInput = Omit<Inquiry, "id" | "createdAt" | "status">;

export interface NewsItem {
  id: string;
  /** yyyy-mm-dd */
  date: string;
  title: string;
  text: string;
}

export interface OpeningHour {
  id: string;
  day: string;
  time: string;
}

export interface SiteContent {
  heroHeadline: string;
  heroSubline: string;
  announcement: string;
  phone: string;
  email: string;
  street: string;
  city: string;
  hours: OpeningHour[];
}

export interface SiteData {
  version: number;
  content: SiteContent;
  news: NewsItem[];
  inquiries: Inquiry[];
  adminPassword: string;
}

export function createSeed(): SiteData {
  return {
    version: DATA_VERSION,
    adminPassword: DEFAULT_ADMIN_PASSWORD,
    content: {
      heroHeadline: "Vielfalt verbindet.",
      heroSubline: "Ganzheitliche Ergotherapie für jedes Lebensalter in Buxtehude",
      announcement: "Praxiseröffnung am 01.01.2027 · Termine ab sofort vereinbar",
      phone: "01520 9131833",
      email: "ergotherapie.pieper@gmail.com",
      street: "Bahnhofstraße 40",
      city: "21614 Buxtehude",
      hours: [
        { id: "h1", day: "Montag – Freitag", time: "Termine nach Vereinbarung" },
        { id: "h2", day: "Hausbesuche", time: "nach ärztlicher Verordnung" },
      ],
    },
    news: [
      {
        id: "n1",
        date: "2027-01-01",
        title: "Wir haben eröffnet!",
        text: "Seit dem 01.01.2027 sind wir in der Bahnhofstraße 40 in Buxtehude für Sie da. Wir freuen uns auf Sie!",
      },
      {
        id: "n2",
        date: "2026-12-01",
        title: "Termine ab sofort vereinbar",
        text: "Sie haben bereits eine Verordnung oder möchten sich informieren? Rufen Sie uns an oder nutzen Sie unser Anfrageformular.",
      },
    ],
    inquiries: [
      {
        id: "i1",
        createdAt: "2026-12-28T09:14:00.000Z",
        name: "Beispiel: Anna Muster",
        phone: "0151 0000001",
        email: "anna.muster@example.com",
        fachbereich: "Pädiatrie",
        verordnung: "ja",
        zeiten: "Dienstag oder Donnerstag nachmittags",
        nachricht: "Unser Sohn (6) hat eine Verordnung vom Kinderarzt erhalten.",
        status: "neu",
      },
      {
        id: "i2",
        createdAt: "2026-12-22T15:40:00.000Z",
        name: "Beispiel: Jürgen Probe",
        phone: "0151 0000002",
        email: "",
        fachbereich: "Handtherapie",
        verordnung: "nein",
        zeiten: "Vormittags",
        nachricht: "Nach einer Handgelenks-OP suche ich Unterstützung. Was benötige ich?",
        status: "gelesen",
      },
      {
        id: "i3",
        createdAt: "2026-12-15T11:05:00.000Z",
        name: "Beispiel: Helga Test",
        phone: "0151 0000003",
        email: "helga.test@example.com",
        fachbereich: "Geriatrie",
        verordnung: "ja",
        zeiten: "Hausbesuch, flexibel",
        nachricht: "Anfrage für meine Mutter, Hausbesuch wurde verordnet.",
        status: "erledigt",
      },
    ],
  };
}

/* ---------- pure helpers (tested) ---------- */

export function addInquiry(
  data: SiteData,
  input: InquiryInput,
  id: string,
  createdAt: string,
): SiteData {
  return { ...data, inquiries: [{ ...input, id, createdAt, status: "neu" }, ...data.inquiries] };
}

export function setInquiryStatus(data: SiteData, id: string, status: InquiryStatus): SiteData {
  return {
    ...data,
    inquiries: data.inquiries.map((i) => (i.id === id ? { ...i, status } : i)),
  };
}

export function removeInquiry(data: SiteData, id: string): SiteData {
  return { ...data, inquiries: data.inquiries.filter((i) => i.id !== id) };
}

export function countByFachbereich(inquiries: Inquiry[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const i of inquiries) out[i.fachbereich] = (out[i.fachbereich] ?? 0) + 1;
  return out;
}

export function checkPassword(data: SiteData, attempt: string): boolean {
  return attempt.length > 0 && attempt === data.adminPassword;
}

function csvCell(value: string): string {
  // Neutralise spreadsheet formulas, then quote.
  const safe = /^[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function inquiriesToCsv(inquiries: Inquiry[]): string {
  const head = [
    "Datum",
    "Name",
    "Telefon",
    "E-Mail",
    "Fachbereich",
    "Verordnung",
    "Wunschzeiten",
    "Nachricht",
    "Status",
  ];
  const rows = inquiries.map((i) =>
    [
      i.createdAt,
      i.name,
      i.phone,
      i.email,
      i.fachbereich,
      i.verordnung,
      i.zeiten,
      i.nachricht,
      i.status,
    ]
      .map(csvCell)
      .join(";"),
  );
  return [head.map(csvCell).join(";"), ...rows].join("\r\n");
}

export function parseStored(raw: string | null): SiteData | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SiteData> | null;
    if (!parsed || parsed.version !== DATA_VERSION || !parsed.content) return null;
    const seed = createSeed();
    return {
      version: DATA_VERSION,
      adminPassword:
        typeof parsed.adminPassword === "string" ? parsed.adminPassword : seed.adminPassword,
      content: { ...seed.content, ...parsed.content },
      news: Array.isArray(parsed.news) ? parsed.news : seed.news,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : seed.inquiries,
    };
  } catch {
    return null;
  }
}

/* ---------- browser store ---------- */

const SEED = createSeed();
let state: SiteData = SEED;
let loaded = false;
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked: keep working in memory.
  }
}

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  let stored: SiteData | null = null;
  try {
    stored = parseStored(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    stored = null;
  }
  if (stored) {
    state = stored;
  } else {
    state = SEED;
    persist();
  }
  window.addEventListener("storage", (e) => {
    if (e.key !== STORAGE_KEY) return;
    state = parseStored(e.newValue) ?? SEED;
    emit();
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): SiteData {
  ensureLoaded();
  return state;
}

function getServerSnapshot(): SiteData {
  return SEED;
}

export function updateSite(fn: (data: SiteData) => SiteData) {
  ensureLoaded();
  state = fn(state);
  persist();
  emit();
}

export function resetSite() {
  updateSite(() => createSeed());
}

export function useSiteData(): SiteData {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function formatDate(isoDay: string): string {
  const [y, m, d] = isoDay.slice(0, 10).split("-");
  return y && m && d ? `${d}.${m}.${y}` : isoDay;
}
