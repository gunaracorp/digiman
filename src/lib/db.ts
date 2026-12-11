import { readFileSync } from "node:fs";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Mode database hasil build (db/mode.json ditulis scripts/vercel-build.mjs
 * dan ikut ter-bundle via outputFileTracingIncludes).
 *
 * Kenapa perlu: generated Prisma Client memvalidasi kesesuaian driver
 * adapter dengan provider schema — adapter-pg + client sqlite meledak dengan
 * PrismaClientInitializationError. Pada jalur FALLBACK (Postgres gagal saat
 * build), client yang di-bundle adalah SQLITE sementara POSTGRES_URL bisa
 * saja masih terpasang di env Vercel → keputusan runtime WAJIB mengikuti
 * penanda build, bukan sekadar env.
 */
function bundleDbMode(): "postgres" | "sqlite" | null {
  try {
    const parsed: unknown = JSON.parse(readFileSync("db/mode.json", "utf8"));
    if (parsed && typeof parsed === "object" && "mode" in parsed) {
      const mode = (parsed as { mode?: unknown }).mode;
      if (mode === "postgres" || mode === "sqlite") return mode;
    }
    return null;
  } catch {
    // Build lokal tanpa provisioning (mode developer) — pakai logika env.
    return null;
  }
}

function createAdapter() {
  const mode = bundleDbMode();
  if (process.env.POSTGRES_URL && mode !== "sqlite") {
    const connectionString = process.env.POSTGRES_URL;
    // Prisma Postgres (db.prisma.io, *.prisma-data.net) mewajibkan TLS —
    // driver pg tidak selalu mengaktifkannya otomatis dari connection string.
    const isPrismaPostgres =
      /@(?:[\w.-]+\.)?(?:db\.prisma\.io|prisma-data\.net):/.test(
        connectionString
      );
    return new PrismaPg({
      connectionString,
      ...(isPrismaPostgres ? { ssl: { rejectUnauthorized: false } } : {}),
    });
  }
  // Runtime Vercel (VERCEL=1) tanpa Postgres: jalur SQLite DETERMINISTIK ke
  // file yang dibuat saat build dari db/backup.json dan di-bundle via
  // outputFileTracingIncludes (next.config.ts). DATABASE_URL dari dashboard
  // sengaja diabaikan di lingkungan Vercel — nilai lama (mis. milik repo lama)
  // bisa menunjuk file yang tidak ada di Lambda dan membuat semua query gagal.
  if (process.env.VERCEL) {
    return new PrismaLibSql({ url: "file:./db/custom.db" });
  }
  return new PrismaLibSql({
    url: process.env.DATABASE_URL ?? "file:./db/custom.db",
  });
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: createAdapter(),
    log: ["query"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
