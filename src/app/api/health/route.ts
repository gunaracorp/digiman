import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import pkg from "../../../../package.json";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * GET /api/health — endpoint observability (Genesis Stage 3) untuk uptime
 * monitor (UptimeRobot, Better Stack, dsb.) dan orkestrasi.
 *
 * Kontrak: 200 + db:"ok" saat database terjangkau; 503 + db:"down" saat
 * tidak. Halaman publik aplikasi tetap hidup walau DB turun (fallback
 * statis), jadi 503 di sini bermakna "fitur dinamis degraded", bukan situs
 * mati — monitor dapat memakai informasi itu untuk alarm bertingkat.
 */
export async function GET() {
  const payload = {
    status: "ok",
    db: "ok" as "ok" | "down",
    version: pkg.version,
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  };

  try {
    await db.$queryRaw`SELECT 1`;
  } catch {
    payload.db = "down";
    payload.status = "degraded";
    return NextResponse.json(payload, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }

  return NextResponse.json(payload, {
    headers: { "Cache-Control": "no-store" },
  });
}
