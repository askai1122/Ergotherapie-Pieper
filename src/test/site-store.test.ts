import { describe, expect, it } from "vitest";
import {
  addInquiry,
  checkPassword,
  countByFachbereich,
  createSeed,
  inquiriesToCsv,
  setInquiryStatus,
} from "@/lib/site-store";

const input = {
  name: "Erika Beispiel",
  phone: "040 123",
  email: "",
  fachbereich: "Neurologie",
  verordnung: "ja" as const,
  zeiten: "",
  nachricht: "",
};

describe("site store rules", () => {
  it("accepts only the demo password pieper2027 on a fresh site", () => {
    const seed = createSeed();
    expect(checkPassword(seed, "pieper2027")).toBe(true);
    expect(checkPassword(seed, "pieper2026")).toBe(false);
    expect(checkPassword(seed, "")).toBe(false);
  });

  it("stores a new inquiry as 'neu' and counts it under its Fachbereich", () => {
    const seed = createSeed();
    const next = addInquiry(seed, input, "x1", "2027-01-02T10:00:00.000Z");
    expect(next.inquiries).toHaveLength(seed.inquiries.length + 1);
    expect(next.inquiries[0]?.status).toBe("neu");
    expect(countByFachbereich(next.inquiries)["Neurologie"]).toBe(1);
  });

  it("marks an inquiry as done without touching the others", () => {
    const next = addInquiry(createSeed(), input, "x1", "2027-01-02T10:00:00.000Z");
    const done = setInquiryStatus(next, "x1", "erledigt");
    expect(done.inquiries.find((i) => i.id === "x1")?.status).toBe("erledigt");
    expect(done.inquiries.find((i) => i.id === "i1")?.status).toBe("neu");
  });

  it("exports one CSV row per inquiry and defuses formulas", () => {
    const data = addInquiry(
      { ...createSeed(), inquiries: [] },
      { ...input, name: "=SUM(A1)" },
      "x1",
      "2027-01-02T10:00:00.000Z",
    );
    const lines = inquiriesToCsv(data.inquiries).split("\r\n");
    expect(lines).toHaveLength(2);
    expect(lines[1]).toContain(`"'=SUM(A1)"`);
  });
});
