/**
 * vercel-build.mjs — langkah pra-build yang sadar-environment.
 *
 * Dipanggil oleh `npm run build` sebelum `next build`.
 *
 * 1) POSTGRES_URL tersedia (produksi Vercel + database nyata, mis. Prisma
 *    Postgres db.prisma.io): `prisma db push` (prisma.config.ts otomatis
 *    memakai schema provider "postgresql" saat POSTGRES_URL ada — tanpa itu
 *    CLI menolak URL Postgres dengan P1013 dan build gagal sebelum next
 *    build) + generate + provision (seed hanya bila database kosong).
 *    GAGAL (DB mati/URL salah) → JATUH ke jalur SQLite: build tetap hijau
 *    dan situs tetap ter-deploy dengan data snapshot, alih-alih deployment
 *    macet selamanya di build lama. API DB tetap 503 (jujur) sampai
 *    Postgres diperbaiki; perbaikan berikutnya tinggal redeploy.
 * 2) VERCEL tanpa POSTGRES_URL (project baru, pratinjau dependabot):
 *    provisioning SQLite dari `db/backup.json` yang ikut di-commit.
 * 3) Lokal developer (bukan VERCEL): skip — tidak pernah menimpa DB kerja.
 */
import { execSync } from "node:child_process";
import fs from "node:fs";

function run(cmd, env = process.env) {
  execSync(cmd, { stdio: "inherit", env });
}

/**
 * Tulis penanda mode database yang dibaca RUNTIME (src/lib/db.ts).
 *
 * Alasannya krusial: generated Prisma Client memvalidasi kesesuaian driver
 * adapter dengan provider schema (adapter-pg + client sqlite → crash saat
 * build/runtime). Penanda membuat keputusan runtime DETERMINISTIK mengikuti
 * apa yang benar-benar terjadi saat build:
 * - mode "postgres" → runtime pakai PrismaPg (POSTGRES_URL).
 * - mode "sqlite"   → runtime PAKSA jalur SQLite walau POSTGRES_URL masih
 *   terpasang di env Vercel (jalur fallback) — cocok dengan client sqlite
 *   hasil generate, file db/custom.db ter-bundle via outputFileTracingIncludes.
 * File ikut ter-bundle karena tracing ./db/** di next.config.ts.
 */
function writeDbMode(mode) {
  fs.writeFileSync(
    "db/mode.json",
    `${JSON.stringify({ mode, at: new Date().toISOString() }, null, 2)}\n`
  );
  console.log(`[build] Mode database runtime: ${mode} (db/mode.json)`);
}

const url = process.env.POSTGRES_URL;
const isVercel = process.env.VERCEL === "1";

if (!url && !isVercel) {
  console.warn(
    "[build] Bukan build Vercel & tanpa POSTGRES_URL — lewati provisioning (mode lokal developer)."
  );
  process.exit(0);
}

if (url) {
  try {
    console.log(
      "[build] Jalur Postgres: menyinkronkan skema (schema postgresql diturunkan otomatis oleh prisma.config.ts)..."
    );
    run("prisma db push");
    // Pastikan Prisma Client yang di-bundle cocok dengan provider postgresql
    // (postinstall sudah generate, ini belt-and-braces).
    run("prisma generate");
    console.log("[build] Provisioning data (seed hanya bila database kosong)...");
    run("tsx scripts/provision.ts");
    writeDbMode("postgres");
    process.exit(0);
  } catch (error) {
    console.error(
      `[build] ⚠️  Jalur Postgres gagal: ${error instanceof Error ? error.message : String(error)}`
    );
    console.error(
      "[build] ⚠️  FALLBACK ke SQLite snapshot: deployment tetap jalan dan seluruh data baca tersaji (mode baca); tulis ke database menunggu POSTGRES_URL diperbaiki lalu redeploy."
    );
  }
}

// Jalur SQLite (VERCEL tanpa Postgres ATAU fallback dari kegagalan Postgres).
// POSTGRES_URL DIHAPUS dari env proses ini supaya prisma.config.ts memakai
// schema "sqlite" (bukan schema postgres dengan URL file → P1013) dan
// src/lib/db.ts memakai jalur file — bukan mencoba koneksi Postgres.
const sqliteEnv = { ...process.env };
delete sqliteEnv.POSTGRES_URL;
sqliteEnv.DATABASE_URL = "file:./db/custom.db";

console.log("[build] Provisi SQLite ke file:./db/custom.db (dari db/backup.json)...");
run("prisma db push --accept-data-loss", sqliteEnv);
// Regenerate client sebagai SQLITE — krusial pada jalur fallback: postinstall
// tadi meng-generate client POSTGRES (POSTGRES_URL masih ada saat install).
run("prisma generate", sqliteEnv);
console.log("[build] Memulihkan data dari db/backup.json (db:restore)...");
run("bun run db:restore", sqliteEnv);
writeDbMode("sqlite");
process.exit(0);
