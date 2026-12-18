import { describe, it, expect, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST as contactPOST } from "@/app/api/contact/route";
import { POST as chatPOST } from "@/app/api/chat/route";
import { POST as genesisPOST } from "@/app/api/genesis-contact/route";
import { POST as proposalsPOST } from "@/app/api/proposals/route";
import { POST as trackPOST } from "@/app/api/track/route";

// Uji HERMETIK: layer DB di-mock — di CI tidak ada berkas SQLite (pelajaran
// push 3fb557b: uji track menyentuh pageView nyata → "no such table" → gagal).
vi.mock("@/lib/db", () => ({
  db: {
    pageView: { create: vi.fn().mockResolvedValue({}) },
    chatLog: {
      findMany: vi.fn().mockResolvedValue([]),
      create: vi.fn().mockResolvedValue({}),
    },
    contactMessage: { create: vi.fn().mockResolvedValue({}) },
  },
}));

/**
 * Uji regresi bug sweep 0.23.1 — body BUKAN-JSON tidak boleh menghasilkan
 * 500 di endpoint publik mana pun. Sebelum perbaikan: /api/contact dan
 * /api/chat melempar 500 (parse error tertelan catch generik).
 * Catatan: payload rusak GAGAL di parse — sebelum menyentuh DB/LLM.
 */
function badRequest(path: string): NextRequest {
  return new NextRequest(`http://localhost:3000${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "<<bukan json>>",
  });
}

describe("api — body rusak tidak pernah 500", () => {
  it("POST /api/contact → 400 (bukan 500)", async () => {
    const res = await contactPOST(badRequest("/api/contact"));
    expect(res.status).toBe(400);
    const json = (await res.json()) as { ok?: boolean };
    expect(json.ok).toBe(false);
  });

  it("POST /api/chat → 400 (bukan 500)", async () => {
    const res = await chatPOST(badRequest("/api/chat"));
    expect(res.status).toBe(400);
    const json = (await res.json()) as { error?: string };
    expect(json.error).toBeTruthy();
  });

  it("POST /api/genesis-contact → 400 (bukan 500)", async () => {
    const res = await genesisPOST(badRequest("/api/genesis-contact"));
    expect(res.status).toBe(400);
    const json = (await res.json()) as { ok?: boolean };
    expect(json.ok).toBe(false);
  });

  it("POST /api/proposals → 400 (bukan 500)", async () => {
    const res = await proposalsPOST(badRequest("/api/proposals"));
    expect(res.status).toBe(400);
  });

  it("POST /api/track → 200 ok (beacon analitik lenien by design)", async () => {
    const res = await trackPOST(badRequest("/api/track"));
    expect(res.status).toBe(200);
    const json = (await res.json()) as { ok?: boolean };
    expect(json.ok).toBe(true);
  });
});
