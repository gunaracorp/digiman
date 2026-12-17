/**
 * business-data.ts — sumber data Genesis Stage 2 (docs/DATA-MODEL.md).
 *
 * DB-first dengan fallback statis: unit holding & insights dibaca dari
 * database (dikelola via /admin/bisnis & /admin/insight); bila DB kosong
 * atau gagal, jatuh ke katalog statis src/content/holding.ts — halaman
 * /genesis tidak pernah mati (pola resiliensi konsep pertama).
 */
import { db } from "@/lib/db";
import {
  BUSINESS_UNITS,
  INSIGHTS,
  type BusinessUnit,
} from "@/content/holding";
import type { InsightItem } from "@/components/digiman/insights";

const STAGES = ["Operating", "Building", "Genesis"] as const;

/** Parse string JSON aman → unknown[]; bila rusak, kembalikan []. */
function safeParseArray(json: string): unknown[] {
  try {
    const parsed = JSON.parse(json);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Unit holding tayang — dari tabel BusinessUnit (visible, urut order).
 * Fallback statis bila tabel kosong atau koneksi DB gagal.
 */
export async function getBusinessUnits(): Promise<BusinessUnit[]> {
  try {
    const rows = await db.businessUnit.findMany({
      where: { visible: true },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    });
    if (rows.length === 0) return BUSINESS_UNITS;

    return rows.map((row) => ({
      key: row.key,
      name: row.name,
      tagline: row.tagline,
      sector: row.sector,
      stage: (STAGES as readonly string[]).includes(row.stage)
        ? (row.stage as BusinessUnit["stage"])
        : "Building",
      description: row.description,
      focus: safeParseArray(row.focus).filter(
        (v): v is string => typeof v === "string"
      ),
      attributes: safeParseArray(row.attributes)
        .map((v) => v as { label?: unknown; value?: unknown })
        .filter(
          (v): v is { label: string; value: string } =>
            typeof v.label === "string" && typeof v.value === "string"
        ),
    }));
  } catch (error) {
    console.error("[business-data] DB gagal — fallback statis holding.ts:", error);
    return BUSINESS_UNITS;
  }
}

/**
 * Insights tayang — dari tabel Insight (urut publishedAt terbaru).
 * Fallback statis bila tabel kosong atau koneksi DB gagal.
 */
export async function getInsights(): Promise<InsightItem[]> {
  try {
    const rows = await db.insight.findMany({
      orderBy: [{ publishedAt: "desc" }],
      take: 12,
    });
    if (rows.length === 0) return fallbackInsights();

    return rows.map((row) => ({
      slug: row.slug,
      title: row.title,
      excerpt: row.excerpt,
      category: row.category,
      readMinutes: row.readMinutes,
      publishedAt: row.publishedAt,
      featured: row.featured,
    }));
  } catch (error) {
    console.error("[business-data] DB gagal — fallback statis INSIGHTS:", error);
    return fallbackInsights();
  }
}

/** INSIGHTS (holding.ts, daysAgo) → InsightItem — pemetaan fallback asli. */
function fallbackInsights(): InsightItem[] {
  return INSIGHTS.map((seed) => ({
    slug: seed.slug,
    title: seed.title,
    excerpt: seed.excerpt,
    category: seed.category,
    readMinutes: seed.readMinutes,
    publishedAt: new Date(Date.now() - seed.daysAgo * 86_400_000),
    featured: seed.featured,
  }));
}
