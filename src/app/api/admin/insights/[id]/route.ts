import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { logActivity, requireWrite } from "@/lib/admin-guard";

export async function DELETE(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const session = await requireWrite(req, "insights");
  if (session instanceof NextResponse) return session;
  const { id } = await ctx.params;

  try {
    const insight = await db.insight.delete({ where: { id } });
    await logActivity(session.username, "DELETE", `Menghapus insight “${insight.title}”`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Insight tidak ditemukan." }, { status: 404 });
  }
}
