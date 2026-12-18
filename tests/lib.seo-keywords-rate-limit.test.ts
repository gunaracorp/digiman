import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { rateLimit, clientIpFrom } from "@/lib/rate-limit";

/**
 * Uji SEO GOD MODE — korpus 1.000 kata kunci + 1.000 tagar.
 * Kontrak paling krusial: DETERMINISTIK (nol hydration mismatch) dan
 * SELALU tepat 1.000 + 1.000 tanpa duplikat (janji di README row #12).
 */
describe("lib/seo-keywords", () => {
  it("memiliki tepat 1.000 kata kunci dan 1.000 tagar", async () => {
    const m = await import("@/lib/seo-keywords");
    expect(m.ALL_KEYWORDS).toHaveLength(1000);
    expect(m.ALL_HASHTAGS).toHaveLength(1000);
    expect(m.SEO_STATS.keywords).toBe(1000);
    expect(m.SEO_STATS.hashtags).toBe(1000);
  });

  it("nol duplikat di kedua korpus", async () => {
    const m = await import("@/lib/seo-keywords");
    expect(new Set(m.ALL_KEYWORDS).size).toBe(m.ALL_KEYWORDS.length);
    expect(new Set(m.ALL_HASHTAGS).size).toBe(m.ALL_HASHTAGS.length);
  });

  it("entitas brand selalu di posisi terdepan (strategi SERP brand)", async () => {
    const m = await import("@/lib/seo-keywords");
    expect(m.ALL_KEYWORDS[0]).toContain("digiman");
    expect(m.ALL_HASHTAGS[0]).toContain("DIGIMAN");
  });

  it("DETERMINISTIK — evaluasi modul ulang menghasilkan korpus identik", async () => {
    const a = await import("@/lib/seo-keywords");
    const snapshot = JSON.stringify([a.ALL_KEYWORDS, a.ALL_HASHTAGS]);
    vi.resetModules();
    const b = await import("@/lib/seo-keywords");
    expect(JSON.stringify([b.ALL_KEYWORDS, b.ALL_HASHTAGS])).toBe(snapshot);
  });

  it("topKeywords/topHashtags memotong sesuai urutan prioritas", async () => {
    const m = await import("@/lib/seo-keywords");
    const top250 = m.topKeywords(250);
    expect(top250).toHaveLength(250);
    expect(top250).toEqual(m.ALL_KEYWORDS.slice(0, 250));
    expect(m.topHashtags(50)).toEqual(m.ALL_HASHTAGS.slice(0, 50));
  });

  it("direktori pasangan layanan × kota terisi (SEO Hub hidup)", async () => {
    const m = await import("@/lib/seo-keywords");
    expect(m.DIRECTORY_PAIRS.length).toBeGreaterThan(0);
    expect(m.DIRECTORY_PAIRS.length).toBeLessThanOrEqual(96);
    expect(m.SEO_STATS.cities).toBeGreaterThan(0);
    expect(m.SEO_STATS.services).toBeGreaterThan(0);
    expect(m.SEO_STATS.longTails).toBeGreaterThan(0);
  });
});

/**
 * Uji rate limiter — pertahanan anti flood & brute force (Genesis Stage 3).
 * Kontrak: limit habis → 429-equivalent (ok:false + retryAfter), jendela
 * baru → diizinkan lagi, kunci antar-IP terisolasi.
 */
describe("lib/rate-limit", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-18T08:00:00Z"));
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("mengizinkan permintaan sampai limit, lalu memblokir sisanya", () => {
    const key = "unit:contact:1";
    for (let i = 0; i < 5; i += 1) {
      expect(rateLimit(key, 5)).toEqual({ ok: true });
    }
    const blocked = rateLimit(key, 5);
    expect(blocked.ok).toBe(false);
    expect(blocked.retryAfter).toBeGreaterThan(0);
    expect(blocked.retryAfter).toBeLessThanOrEqual(60);
  });

  it("jendela berakhir → kuota kembali penuh", () => {
    const key = "unit:chat:1";
    for (let i = 0; i < 3; i += 1) rateLimit(key, 3);
    expect(rateLimit(key, 3).ok).toBe(false);
    vi.advanceTimersByTime(60_001);
    expect(rateLimit(key, 3)).toEqual({ ok: true });
  });

  it("limit kecil (register 3/menit) tepat di percobaan ke-4", () => {
    const key = "unit:register:1";
    expect(rateLimit(key, 3).ok).toBe(true);
    expect(rateLimit(key, 3).ok).toBe(true);
    expect(rateLimit(key, 3).ok).toBe(true);
    expect(rateLimit(key, 3).ok).toBe(false);
  });

  it("kunci berbeda tidak saling memengaruhi", () => {
    expect(rateLimit("unit:iso:a", 1).ok).toBe(true);
    expect(rateLimit("unit:iso:a", 1).ok).toBe(false);
    expect(rateLimit("unit:iso:b", 1).ok).toBe(true);
  });

  it("retryAfter membulatkan ke atas (Math.ceil)", () => {
    const key = "unit:ceil:1";
    rateLimit(key, 1, 1500); // window 1,5 dtk
    rateLimit(key, 1, 1500); // blokir
    const blocked = rateLimit(key, 1, 1500);
    expect(blocked.ok).toBe(false);
    expect(blocked.retryAfter).toBe(2); // sisa ~1,5 dtk → ceil 2
  });

  it("clientIpFrom: x-forwarded-for → x-real-ip → unknown", () => {
    const h = (init: Record<string, string>) => new Headers(init);
    expect(clientIpFrom({ headers: h({ "x-forwarded-for": "1.2.3.4, 5.6.7.8" }) })).toBe("1.2.3.4");
    expect(clientIpFrom({ headers: h({ "x-real-ip": "9.9.9.9" }) })).toBe("9.9.9.9");
    expect(clientIpFrom({ headers: h({}) })).toBe("unknown");
    expect(clientIpFrom({ headers: h({ "x-forwarded-for": "  7.7.7.7 , 8.8.8.8" }) })).toBe("7.7.7.7");
  });
});
