/**
 * vercel-build.mjs — langkah pra-build yang sadar-environment.
 *
 * Dipanggil oleh `npm run build` sebelum `next build`.
 *
 * 1) POSTGRES_URL tersedia (produksi Vercel + database): sinkronkan skema
 *    (`prisma db push` — tanpa --accept-data-loss, sehingga perubahan skema
 *    yang destruktif akan gagal keras alih-alih diam-diam menghapus data
 *    produksi), lalu provision data (seed hanya bila database masih kosong).
 * 2) TANPA database sama sekali (project Vercel yang baru dibuat, deployment
 *    pratinjau dependabot): provisioning SQLite dari `db/backup.json` yang
 *    ikut di-commit — menjalankan build dengan data asli sehingga seluruh
 *    halaman publik (yang dirender statis) memuat konten lengkap, bukan
 *    default generik. Hanya aktif di lingkungan Vercel (VERCEL=1) agar build
 *    lokal developer tidak pernah menimpa database kerjanya.
 */
import { execSync } from "node:child_process";

const url = process.env.POSTGRES_URL;

if (!url && !(process.env.VERCEL === "1" && !process.env.DATABASE_URL)) {
  console.warn(
    "[build] Tidak ada POSTGRES_URL / bukan build Vercel tanpa DB — lewati provisioning (mode lokal developer)."
  );
  process.exit(0);
}

if (!url) {
  console.log(
    "[build] Vercel tanpa POSTGRES_URL/DATABASE_URL — provisioning SQLite dari db/backup.json (di-commit)..."
  );
  // Prisma CLI membaca URL dari prisma.config.ts (POSTGRES_URL ?? DATABASE_URL).
  // Jalur file konsisten dengan default runtime src/lib/db.ts: file:./db/custom.db
  execSync("prisma db push --accept-data-loss", {
    stdio: "inherit",
    env: { ...process.env, DATABASE_URL: "file:./db/custom.db" },
  });
  console.log("[build] Memulihkan data dari db/backup.json (db:restore)...");
  execSync("bun run db:restore", { stdio: "inherit" });
  process.exit(0);
}

console.log("[build] Menyinkronkan skema database (prisma db push)...");
execSync("prisma db push", { stdio: "inherit" });

console.log("[build] Provisioning data (seed hanya bila database kosong)...");
execSync("tsx scripts/provision.ts", { stdio: "inherit" });
