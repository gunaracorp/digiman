import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { logActivity, requireWrite } from "@/lib/admin-guard";

export async function DELETE(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const session = await requireWrite(req, "businesses");
  if (session instanceof NextResponse) return session;
  const { id } = await ctx.params;

  try {
    const unit = await db.businessUnit.delete({ where: { id } });
    await logActivity(session.username, "DELETE", `Menghapus unit bisnis “${unit.name}”`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unit bisnis tidak ditemukan." }, { status: 404 });
  }
}
