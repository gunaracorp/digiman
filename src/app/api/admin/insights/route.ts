import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { cleanStr, logActivity, requireAdmin, requireWrite } from "@/lib/admin-guard";

const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;
const MAX_EXCERPT = 600;

export async function GET(req: NextRequest) {
  const session = await requireAdmin(req);
  if (!session) return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });

  const insights = await db.insight.findMany({
    orderBy: [{ publishedAt: "desc" }, { createdAt: "asc" }],
  });
  return NextResponse.json({ insights });
}

/** POST — create/update (body.id ada → update). publishedAt ISO string. */
export async function POST(req: NextRequest) {
  const session = await requireWrite(req, "insights");
  if (session instanceof NextResponse) return session;

  try {
    const body = await req.json().catch(() => ({}));
    const slug = cleanStr(body.slug, 100).toLowerCase();
    const title = cleanStr(body.title, 160);
    const excerpt = cleanStr(body.excerpt, MAX_EXCERPT);
    const category = cleanStr(body.category, 60) || "Arsitektur";
    const readMinutes = Number.isFinite(Number(body.readMinutes))
      ? Math.max(1, Math.min(60, Math.round(Number(body.readMinutes))))
      : 5;
    const featured = body.featured === true;

    let publishedAt = new Date();
    if (typeof body.publishedAt === "string" && body.publishedAt.trim()) {
      const parsed = new Date(body.publishedAt);
      if (!Number.isNaN(parsed.getTime())) publishedAt = parsed;
    }

    if (!slug || !title || !excerpt) {
      return NextResponse.json(
        { error: "Slug, judul, dan ringkasan wajib diisi." },
        { status: 400 }
      );
    }
    if (!SLUG_RE.test(slug)) {
      return NextResponse.json(
        { error: "Slug hanya boleh huruf kecil, angka, dan tanda hubung." },
        { status: 400 }
      );
    }

    const data = { slug, title, excerpt, category, readMinutes, publishedAt, featured };

    if (body.id) {
      const dup = await db.insight.findUnique({ where: { slug } });
      if (dup && dup.id !== String(body.id)) {
        return NextResponse.json({ error: "Slug sudah dipakai insight lain." }, { status: 409 });
      }
      const current = await db.insight.findUnique({ where: { id: String(body.id) } });
      if (!current) {
        return NextResponse.json({ error: "Insight tidak ditemukan." }, { status: 404 });
      }
      const updated = await db.insight.update({ where: { id: current.id }, data });
      await logActivity(session.username, "UPDATE", `Mengubah insight “${title}”`);
      return NextResponse.json({ insight: updated });
    }

    const created = await db.insight.create({ data });
    await logActivity(session.username, "CREATE", `Menambah insight “${title}”`);
    return NextResponse.json({ insight: created }, { status: 201 });
  } catch (e) {
    console.error("POST /api/admin/insights error:", e);
    return NextResponse.json({ error: "Gagal menyimpan insight." }, { status: 500 });
  }
}
