import 'dotenv/config'
import fs from 'node:fs'
import { defineConfig } from 'prisma/config'

/**
 * Konfigurasi CLI Prisma (arsitektur generasi baru 7/8).
 *
 * schema.prisma tidak lagi menyimpan URL koneksi — URL untuk perintah CLI
 * (db push / migrate) didefinisikan di sini, sementara PrismaClient saat
 * runtime memakai driver adapter (lihat src/lib/db.ts dan scripts/db.ts).
 *
 * DUAL-MODE (satu kode, dua lingkungan):
 * - Produksi/Vercel (Postgres): set POSTGRES_URL — dipakai duluan.
 * - Sandbox/hosting file-based (SQLite): provider schema "sqlite" +
 *   DATABASE_URL "file:…" (jalur resmi di .env.example).
 */
const CANONICAL_SCHEMA = 'prisma/schema.prisma'
const DERIVED_POSTGRES_SCHEMA = 'prisma/schema.postgres.prisma'

/**
 * Prisma tidak mengizinkan provider ditentukan lewat env — satu schema,
 * satu provider. Produksi dengan POSTGRES_URL (mis. Prisma Postgres
 * db.prisma.io:5432) WAJIB provider "postgresql": dengan schema sqlite,
 * CLI menolak URL Postgres (P1013 "must start with the protocol file:")
 * dan build Vercel gagal sebelum next build dijalankan.
 *
 * Supaya tidak ada dua file schema yang bisa saling tertinggal (drift),
 * schema postgres SELALU diturunkan dari schema kanonik setiap kali config
 * ini dimuat: hanya blok provider yang diganti, seluruh model identik.
 * Penulisan idempoten — aman dipanggil ulang.
 */
function resolveSchemaPath(): string {
  if (!process.env.POSTGRES_URL) return CANONICAL_SCHEMA

  const canonical = fs.readFileSync(CANONICAL_SCHEMA, 'utf8')
  const derived = canonical.replace(
    /provider\s*=\s*"sqlite"/,
    'provider = "postgresql"'
  )
  if (derived === canonical) {
    // Tidak ada blok provider sqlite — kemungkinan schema kanonik sudah
    // diubah manual; tetap pakai apa adanya sebagai schema postgres.
    console.warn(
      '[prisma.config] schema.prisma tidak memuat provider "sqlite" — pastikan provider sudah "postgresql".'
    )
  }
  fs.writeFileSync(DERIVED_POSTGRES_SCHEMA, derived)
  return DERIVED_POSTGRES_SCHEMA
}

export default defineConfig({
  schema: resolveSchemaPath(),
  datasource: {
    // Sengaja toleran: `prisma generate` (postinstall/build) tidak butuh
    // koneksi database, jadi config tidak boleh meledak saat URL belum
    // diset. Perintah yang benar-benar konek (db push / migrate) baru
    // memerlukan URL asli — tanpa itu, error koneksi akan jelas.
    url: process.env.POSTGRES_URL ?? process.env.DATABASE_URL ?? '',
  },
})
