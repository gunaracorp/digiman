import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { clientIpFrom, rateLimit } from "@/lib/rate-limit";

// ── 0.23.1: limiter inline duplikat dihapus — kini memakai modul bersama
// src/lib/rate-limit.ts (Stage 3) yang punya pembersihan bucket otomatis;
// implementasi lama tanpa cleanup = kebocoran memori jangka panjang.

/** Endpoint publik: pencatatan kunjungan halaman (pageview) tanpa cookie pihak ketiga */
export async function POST(req: NextRequest) {
  try {
    // Rate limit ringan: maks 30 track / menit per IP — melebihi itu dianggap
    // bot: balas ok+skipped tanpa simpan (beacon analitik tak boleh gagal keras).
    const { ok } = rateLimit(`track:${clientIpFrom(req)}`, 30);
    if (!ok) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const body = await req.json().catch(() => ({}));
    let path = typeof body.path === "string" ? body.path.slice(0, 200) : "/";
    if (!path.startsWith("/") || path.startsWith("//")) path = "/";
    // Jangan catat halaman internal admin
    if (path.startsWith("/admin") || path.startsWith("/api")) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const referrer = typeof body.referrer === "string" ? body.referrer.slice(0, 300) : "";
    const device = body.device === "mobile" ? "mobile" : "desktop";

    await db.pageView.create({ data: { path, referrer, device } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("POST /api/track error:", e);
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
