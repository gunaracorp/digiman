import Page from "@/app/page";

// CATATAN (fix Vercel 2026-12): `export const dynamic = "force-dynamic"` dihapus.
// Halaman ini membungkus komponen landing yang sama dengan `/` (HomeShell), dan
// `/` dirender statis di build. force-dynamic memaksa halaman memanggil database
// saat RUNTIME di serverless Vercel — pada deployment tanpa POSTGRES_URL/DATABASE_URL
// (mis. project baru yang dibuat Vercel) ini menyebabkan error 500 sehingga
// halaman "jantung" Gunara OS tidak terbuka. Sejajar dengan `/`: data dibakar
// saat build (vercel-build.mjs mem-provision dari db/backup.json), nol ketergantungan
// DB saat runtime, konten ter-update di setiap deploy.

export const metadata = {
  title: "Gunara OS — Arsitektur 165 Dokumen Super Organisasi | DIGIMAN.ID",
  description:
    "Jelajahi Gunara OS, sistem operasi perusahaan DIGIMAN.ID dengan 165 dokumen siap pakai dalam 20 domain kepemimpinan.",
  alternates: { canonical: "https://digiman.id/gunara-os" },
};

export default Page;
