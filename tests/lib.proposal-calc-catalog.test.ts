import { describe, it, expect } from "vitest";
import {
  UNIT_PRICE,
  VALIDITY_DAYS,
  ADDONS,
  DISCOUNT_PCT,
  calcProposal,
  buildLineItems,
  makeProposalCode,
  validUntilFrom,
  fmtDateID,
  fmtRp,
  fmtJt,
  PROPOSAL_STATUSES,
} from "@/lib/proposal-calc";
import { CATALOG, CATEGORY_LABELS } from "@/lib/catalog";

/**
 * Uji kalkulator penawaran + katalog harga — satu sumber kebenaran uang.
 * Angka di sini adalah JANJI HARGA ke pengunjung situs (README row #22):
 * pendirian PT Rp 7 jt · CV Rp 4 jt · perubahan alamat PT Rp 5 jt.
 */
describe("lib/proposal-calc — paket standar", () => {
  const PACKAGES = [
    { code: "PGA-72", name: "Gunara OS Pro", docCount: 72, price: 72_000_000, durationWeeks: "10–14" },
    { code: "PGA-165", name: "Gunara OS Super Organisasi", docCount: 165, price: 165_000_000, durationWeeks: "20–28" },
  ];

  it("PGA-72: subtotal 72 jt × diskon 5% = total 68,4 jt", () => {
    const c = calcProposal(
      { packageCode: "PGA-72", documentCodes: [], addonIds: [] },
      PACKAGES,
    );
    expect(c.docCount).toBe(72);
    expect(c.unitPrice).toBe(UNIT_PRICE);
    expect(c.subtotal).toBe(72_000_000);
    expect(c.discountPct).toBe(5);
    expect(c.discount).toBe(3_600_000);
    expect(c.addons).toHaveLength(0);
    expect(c.total).toBe(68_400_000);
    expect(c.durationLabel).toBe("10–14 minggu");
    expect(c.packageLabel).toBe("PGA-72 — Gunara OS Pro");
  });

  it("PGA-165 + 2 add-on: 165 jt − diskon 12% + 8 jt = 153,2 jt", () => {
    const c = calcProposal(
      {
        packageCode: "PGA-165",
        documentCodes: [],
        addonIds: ["workshop-ekstra", "website"],
      },
      PACKAGES,
    );
    expect(c.discount).toBe(19_800_000);
    const addonsSum = c.addons.reduce((s, a) => s + a.price, 0);
    expect(addonsSum).toBe(8_000_000);
    expect(c.total).toBe(165_000_000 - 19_800_000 + 8_000_000);
  });

  it("kode paket tak dikenal jatuh ke Rakitan Kustom (0 dokumen)", () => {
    const c = calcProposal(
      { packageCode: "TIDAK-ADA", documentCodes: [], addonIds: [] },
      PACKAGES,
    );
    expect(c.packageLabel).toBe("Rakitan Kustom");
    expect(c.docCount).toBe(0);
    expect(c.subtotal).toBe(0);
    expect(c.durationLabel).toBe("—");
  });

  it("line items konsisten dengan total (API & wizard tak bisa beda angka)", () => {
    const c = calcProposal(
      { packageCode: "PGA-165", documentCodes: [], addonIds: ["audit-tahun1"] },
      PACKAGES,
    );
    const items = buildLineItems(c);
    const sum = items.reduce((s, i) => s + i.amount, 0);
    expect(sum).toBe(c.total);
    // item diskon selalu negatif & berlabel persen
    const discountItem = items.find((i) => i.amount < 0);
    expect(discountItem?.label).toContain("12%");
  });

  it("tabel diskon hanya utk 5 paket PGA (kustom tanpa diskon)", () => {
    expect(Object.keys(DISCOUNT_PCT).sort()).toEqual([
      "PGA-120", "PGA-165", "PGA-39", "PGA-45", "PGA-72",
    ]);
    expect(DISCOUNT_PCT["PGA-39"]).toBe(0);
    expect(DISCOUNT_PCT["PGA-165"]).toBe(12);
  });
});

describe("lib/proposal-calc — kustom & tier", () => {
  const DOCS = [
    { code: "A1", tier: "P0 Navigasi" },
    { code: "A2", tier: "P0 Navigasi" },
    { code: "B1", tier: "P3 Warisan" },
  ];

  it("kustom 10 dok: subtotal 10 jt tanpa diskon, durasi 2 minggu", () => {
    const c = calcProposal(
      {
        packageCode: "CUSTOM",
        documentCodes: Array.from({ length: 10 }, (_, i) => `D${i}`),
        addonIds: [],
      },
      [],
    );
    expect(c.subtotal).toBe(10_000_000);
    expect(c.discount).toBe(0);
    expect(c.durationLabel).toBe("2 minggu"); // ceil(10/8) == ceil(10/6) == 2
  });

  it("kustom 13 dok: durasi rentang 2–3 minggu", () => {
    const c = calcProposal(
      {
        packageCode: "CUSTOM",
        documentCodes: Array.from({ length: 13 }, (_, i) => `D${i}`),
        addonIds: [],
      },
      [],
    );
    expect(c.durationLabel).toBe("2–3 minggu"); // min ceil(13/8)=2, max ceil(13/6)=3
  });

  it("tierBreakdown urut P0→P3, kode tak dikenal masuk Tanpa Tier", () => {
    const c = calcProposal(
      {
        packageCode: "CUSTOM",
        documentCodes: ["A1", "A2", "B1", "Z9"],
        addonIds: [],
      },
      [],
      DOCS,
    );
    expect(c.tierBreakdown).toEqual([
      { tier: "P0 Navigasi", count: 2 },
      { tier: "P3 Warisan", count: 1 },
      { tier: "Tanpa Tier", count: 1 },
    ]);
  });

  it("line items tier konsisten dengan subtotal", () => {
    const c = calcProposal(
      { packageCode: "CUSTOM", documentCodes: ["A1", "A2", "B1", "Z9"], addonIds: ["ai-chatbot"] },
      [],
      DOCS,
    );
    const items = buildLineItems(c);
    const tierSum = items
      .filter((i) => i.label.startsWith("Dokumen "))
      .reduce((s, i) => s + i.amount, 0);
    expect(tierSum).toBe(c.subtotal);
    expect(items.find((i) => i.label === "AI chatbot layanan pelanggan")?.amount).toBe(2_500_000);
  });
});

describe("lib/proposal-calc — kode, tanggal, format", () => {
  it("kode proposal selalu PNW-YYYYMMDD-XXX (tanggal dipatok WIB)", () => {
    for (let i = 0; i < 50; i += 1) {
      expect(makeProposalCode(new Date("2026-12-18T04:00:00Z"))).toMatch(
        /^PNW-\d{8}-[A-Z0-9]{3}$/,
      );
    }
    // 18 Des 2026 04:00 UTC = 11:00 WIB → tanggal tetap 20261218
    expect(makeProposalCode(new Date("2026-12-18T04:00:00Z"))).toContain("PNW-20261218-");
  });

  it("masa berlaku penawaran tepat 30 hari", () => {
    const now = new Date("2026-12-18T00:00:00Z");
    expect(validUntilFrom(now).getTime()).toBe(now.getTime() + 30 * 86_400_000);
    expect(VALIDITY_DAYS).toBe(30);
  });

  it("fmtDateID WIB identik antara string & Date (anti hydration)", () => {
    expect(fmtDateID("2026-12-18")).toBe("18 Desember 2026");
    expect(fmtDateID(new Date("2026-12-18T04:00:00Z"))).toBe("18 Desember 2026");
    expect(fmtDateID("bukan-tanggal")).toBe("-");
  });

  it("format rupiah & juta sesuai gaya dokumen resmi", () => {
    expect(fmtRp(68_400_000)).toMatch(/^Rp\s?68\.400\.000$/);
    expect(fmtJt(68_400_000)).toBe("Rp 68,4 jt");
    expect(fmtJt(39_000_000)).toBe("Rp 39 jt");
  });

  it("status alur penawaran lengkap", () => {
    expect(PROPOSAL_STATUSES).toEqual(["DRAFT", "SENT", "NEGOTIATION", "WON", "LOST"]);
    expect(ADDONS.every((a) => a.price > 0 && a.title.length > 0)).toBe(true);
  });
});

describe("lib/catalog — satu sumber kebenaran harga (166 layanan)", () => {
  it("katalog tidak kecil dan slug unik", () => {
    expect(CATALOG.length).toBeGreaterThanOrEqual(160);
    expect(new Set(CATALOG.map((s) => s.slug)).size).toBe(CATALOG.length);
  });

  it("janji harga Desember 2026: PT 7 jt · CV 4 jt · perubahan alamat PT 5 jt", () => {
    const pt = CATALOG.find((s) => s.slug === "pendirian-pt");
    const cv = CATALOG.find((s) => s.slug === "pendirian-cv");
    const ubah = CATALOG.find((s) => s.slug === "perubahan-akta");
    expect(pt?.price).toBe("Mulai Rp 7 jt");
    expect(cv?.price).toBe("Mulai Rp 4 jt");
    expect(ubah?.price).toBe("Mulai Rp 5 jt");
  });

  it("setiap layanan lengkap & kategorinya terdaftar di CATEGORY_LABELS", () => {
    for (const s of CATALOG) {
      expect(s.title.length).toBeGreaterThan(0);
      expect(s.desc.length).toBeGreaterThan(20);
      expect(s.price.length).toBeGreaterThan(0);
      expect(s.icon.length).toBeGreaterThan(0);
      expect(CATEGORY_LABELS[s.category]).toBeDefined();
      expect(s.features.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("layanan unggulan tersedia untuk seksi featured landing", () => {
    expect(CATALOG.filter((s) => s.featured).length).toBeGreaterThanOrEqual(2);
  });
});
