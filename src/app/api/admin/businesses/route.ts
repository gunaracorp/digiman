import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { cleanStr, logActivity, requireAdmin, requireWrite, toInt } from "@/lib/admin-guard";

const STAGES = ["Operating", "Building", "Genesis"] as const;
const KEY_RE = /^[a-z0-9][a-z0-9-]*$/;
const MAX_DESC = 5_000;

export async function GET(req: NextRequest) {
  const session = await requireAdmin(req);
  if (!session) return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });

  const units = await db.businessUnit.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json({ units });
}

/**
 * POST — create/update (body.id ada → update). focus & attributes dikirim
 * sebagai array dari panel dan disimpan JSON-encoded (schema sqlite).
 */
export async function POST(req: NextRequest) {
  const session = await requireWrite(req, "businesses");
  if (session instanceof NextResponse) return session;

  try {
    const body = await req.json().catch(() => ({}));
    const key = cleanStr(body.key, 60).toLowerCase();
    const name = cleanStr(body.name, 120);
    const tagline = cleanStr(body.tagline, 200);
    const sector = cleanStr(body.sector, 80);
    const stage = STAGES.includes(body.stage) ? body.stage : "Building";
    const description = cleanStr(body.description, MAX_DESC);
    const focus = Array.isArray(body.focus)
      ? body.focus.filter((f: unknown) => typeof f === "string" && f.trim()).slice(0, 12)
      : [];
    const attributes = Array.isArray(body.attributes)
      ? body.attributes
          .filter(
            (a: unknown): a is { label: string; value: string } =>
              typeof a === "object" && a !== null &&
              typeof (a as { label?: unknown }).label === "string" &&
              typeof (a as { value?: unknown }).value === "string" &&
              Boolean((a as { label: string }).label.trim())
          )
          .slice(0, 8)
      : [];
    const visible = body.visible !== false;

    if (!key || !name || !tagline || !sector || !description) {
      return NextResponse.json(
        { error: "Key, nama, tagline, sektor, dan deskripsi wajib diisi." },
        { status: 400 }
      );
    }
    if (!KEY_RE.test(key)) {
      return NextResponse.json(
        { error: "Key hanya boleh huruf kecil, angka, dan tanda hubung (slug)." },
        { status: 400 }
      );
    }

    const data = {
      key,
      name,
      tagline,
      sector,
      stage,
      description,
      focus: JSON.stringify(focus),
      attributes: JSON.stringify(attributes),
      visible,
    };

    if (body.id) {
      const existing = await db.businessUnit.findUnique({ where: { key } });
      if (existing && existing.id !== String(body.id)) {
        return NextResponse.json({ error: "Key sudah dipakai unit lain." }, { status: 409 });
      }
      const current = await db.businessUnit.findUnique({ where: { id: String(body.id) } });
      if (!current) {
        return NextResponse.json({ error: "Unit tidak ditemukan." }, { status: 404 });
      }
      const updated = await db.businessUnit.update({
        where: { id: current.id },
        // order eksplisit dipakai tombol naik/turun di panel; tanpa itu posisi dipertahankan
        data: { ...data, order: body.order !== undefined ? toInt(body.order, current.order) : current.order },
      });
      await logActivity(session.username, "UPDATE", `Mengubah unit bisnis “${name}”`);
      return NextResponse.json({ unit: updated });
    }

    const last = await db.businessUnit.findFirst({ orderBy: { order: "desc" } });
    const created = await db.businessUnit.create({
      data: { ...data, order: (last?.order ?? -1) + 1 },
    });
    await logActivity(session.username, "CREATE", `Menambah unit bisnis “${name}” — ${stage}`);
    return NextResponse.json({ unit: created }, { status: 201 });
  } catch (e) {
    console.error("POST /api/admin/businesses error:", e);
    return NextResponse.json({ error: "Gagal menyimpan unit bisnis." }, { status: 500 });
  }
}
