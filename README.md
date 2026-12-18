<div align="center">

<img src="docs/readme-banner.png" alt="DIGIMAN.ID — 7 Lapis Langit Legalitas & Digitalisasi" width="100%" />

# ✨ DIGIMAN.ID — Super Website Legalitas & Digitalisasi

### *Naikkan Bisnis Anda ke 7 Lapis Langit Legalitas & Digitalisasi*

**PT Digital Bisnis Manajemen (digiman.id) × PT Top Konsultan Internasional (topkonsultan.web.id)**

*by **Gugun Gunara** · **Muhammad Lutfi Azmi** (prabudanling) · didukung **Santri Angon***

[![CI](https://github.com/gunaracorp/digiman/actions/workflows/ci.yml/badge.svg?branch=main&style=for-the-badge&label=CI)](https://github.com/gunaracorp/digiman/actions/workflows/ci.yml)
[![Versi](https://img.shields.io/badge/versi-0.23.1-f2c14e?style=for-the-badge)](./CHANGELOG.md)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-0d9488?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-10b981?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind-4-f2c14e?style=for-the-badge&logo=tailwindcss&logoColor=black)](https://tailwindcss.com)
[![Prisma](https://img.shields.io/badge/Prisma-SQLite%20%7C%20Postgres-0d9488?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io)
[![SEO](https://img.shields.io/badge/SEO-GOD%20MODE%20🔥-f2c14e?style=for-the-badge)](#-seo-god-mode--tier-max)
[![Status](https://img.shields.io/badge/status-%2Fstatus-10b981?style=for-the-badge)](#-api--observability--keamanan)

</div>

---

> 🏛️ **Satu pintu dari akta pendirian sampai transformasi digital.** Landing premium bertema *"7 Lapis Langit"*, sistem standarisasi **Gunara OS (165 dokumen super organisasi)**, konsep induk **Genesis** (arsitektur holding ink × capital gold), blog dwibahasa, studio penawaran otomatis ber-PDF, panel admin penuh, **Portal Klien**, **DigiAI Assistant**, dan **SEO God Mode: 1.000 kata kunci + 1.000 tagar** — semuanya dalam satu aplikasi Next.js 16 yang terpantau kesehatannya (`/api/health` + `/status`).

---

## 📖 Daftar Isi

| | | |
|:---|:---|:---|
| [✨ Fitur Superpower](#-fitur-superpower) | [🧬 Genesis Holding Layer](#-genesis-holding-layer--konsep-induk) | [🧬 Gunara OS](#-gunara-os--standarisasi-165-dokumen) |
| [🔍 SEO God Mode](#-seo-god-mode--tier-max) | [🔌 API & Observability & Keamanan](#-api--observability--keamanan) | [👑 Entitas & Kredit](#-entitas--kredit) |
| [🌐 Jejak Sosial](#-jejak-sosial-resmi) | [🚀 Menjalankan Proyek](#-menjalankan-proyek) | [🗺️ Peta Rute](#️-peta-rute-app-router-nyata) |
| [🚢 Deployment](#-deployment--vercel--dual-mode-db) | [🗂 Struktur](#-struktur-proyek) | [🏗 Arsitektur](#-arsitektur-alur-data) |
| [🧱 Data Model](#-data-model--27-tabel-prisma) | [🗺️ Roadmap](#️-roadmap-genesis) | [📜 Riwayat Update](#-riwayat-update-changelog) |

---

## ✨ Fitur Superpower

<div align="center">

| 🏛️ **Landing Premium** | 🌍 **Dwibahasa ID/EN** | 🧬 **Gunara OS Explorer** |
|---|---|---|
| Hero sinematik, marquee elegan, 7 sektor langit, statistik, testimoni, FAQ, CTA — semua dari database. | Toggle bahasa instan pada seluruh antarmuka, persisten antar-kunjungan. | 20 domain × 165 dokumen, 4 tier prioritas (P0–P3), penjelajahan interaktif. |
| 📝 **Blog Dinamis** | 📄 **Proposal Studio** | 🔐 **Panel Admin** |
| Artikel dwibahasa + JSON-LD `BlogPosting`, pembaca elegan, hitung views. | Wizard 4 langkah → penawaran profesional + hitung addon + **Cetak/Simpan PDF A4 penuh**. | Kelola layanan, testimoni, FAQ, kantor, pengaturan, blog & paket Gunara OS. |
| 🤖 **DigiAI Assistant** | 💬 **Integrasi WhatsApp** | 🎨 **Design System** |
| Asisten AI interaktif menjawab pertanyaan legalitas pengunjung. | Setiap CTA tersambung ke WhatsApp resmi dengan pesan terisi otomatis. | Tailwind 4 + shadcn/ui, tema night emerald × gold, motion halus, dark aesthetic. |
| 🧬 **Genesis Holding** | ⭐ **Portal Klien** | 📊 **Observability** |
| Konsep induk ink × capital gold di `/genesis` — 5 unit bisnis & insights **dikelola dari database**. | Register/login mandiri, dashboard 30 fitur premium, invoice & milestone. | `/api/health` untuk uptime monitor + halaman `/status` publik auto-refresh. |

</div>

---

## 🧬 Genesis Holding Layer — Konsep Induk

> **"Yang masuk ke kita bakal selamat, yang tidak masuk digital akan tertinggal."**

Halaman **`/genesis`** adalah konsep utama (v2 — *pernikahan dua arsitektur*): seluruh konten dibungkus `.genesis-theme` yang **mendeklarasikan ulang design token asli** — palet ink × capital gold, tipografi Geist + Instrument Serif — sehingga hidup berdampingan dengan situs emerald × gold tanpa saling menimpa.

| Bagian Genesis | Sumber Data |
|---|---|
| Hero + jargon + metrik | `src/content/holding.ts` (statis) |
| **5 unit bisnis ekosistem** | DB `BusinessUnit` → panel **`/admin/bisnis`** · fallback statis bila DB kosong/gagal |
| **Insights editorial** | DB `Insight` → panel **`/admin/insight`** · fallback statis |
| 16 jasa berharga (`SERVICE_CATALOG`) | `src/content/holding.ts` — Tabs per unit, harga + deliverables |
| Visi 2125, 46 dewan, teknologi 7 lapis, karier | `src/content/holding.ts` |

**Prinsip resiliensi:** halaman **tidak pernah mati** — bila database tak terjangkau, semua section jatuh ke nilai statis kanonik (`src/lib/business-data.ts`).

---

## 🧬 Gunara OS — Standarisasi 165 Dokumen

**"Sistem operasi" untuk super organisasi:** 165 dokumen terkurasi dalam **20 domain** manajemen, disusun **4 tier prioritas** — dari fondasi kendali (P0) hingga warisan seabad (P3).

| Paket | Nama | Dokumen | Investasi | Durasi | Cocok Untuk |
|---|---|:---:|---:|:---:|---|
| **PGA-39** | Gunara OS Core | 39 | Rp 39 jt | 6–8 mgg | Fondasi kendali perusahaan |
| **PGA-45** | Gunara OS Bisnis | 45 | Rp 45 jt | 7–9 mgg | Fondasi + mesin pertumbuhan awal |
| **PGA-72** | Gunara OS Pro | 72 | Rp 72 jt | 10–14 mgg | Sistem lengkap skala menengah |
| **PGA-120** | Gunara OS Skala | 120 | Rp 120 jt | 16–22 mgg | Ekspansi multi-unit & kemitraan |
| **PGA-165** | Gunara OS Super Organisasi | 165 | Rp 165 jt | 20–28 mgg | Arsitektur penuh + warisan seabad |

<div align="center">

`🟢 P0 Emeralda — 40 dok` · `🩵 P1 Teal — 40 dok` · `🟡 P2 Amber — 48 dok` · `🏅 P3 Gold — 37 dok`

</div>

---

## 🔍 SEO God Mode — Tier Max

<div align="center">

<img src="https://img.shields.io/badge/1.000-Kata%20Kunci-10b981?style=flat-square" /> <img src="https://img.shields.io/badge/1.000-Tagar%20Sosial-f2c14e?style=flat-square" /> <img src="https://img.shields.io/badge/66-Kota%20Indonesia-0d9488?style=flat-square" /> <img src="https://img.shields.io/badge/7-Entitas%20JSON--LD-10b981?style=flat-square" />

</div>

### 🧠 Korpus 1.000 + 1.000 (`src/lib/seo-keywords.ts`)
Generator **deterministik** (nol randomness → nol hydration error) yang merangkai **48 layanan × 66 kota × 89 long-tail intent × 16 modifier** menjadi:

- 🟩 **1.000 kata kunci** — dari `digiman.id` sampai `biaya pendirian pt jakarta murah` — 250 teratas dipasang di `<meta name="keywords">`, seluruhnya dirender **terlihat** di seksi *Direktori Kata Kunci & Tagar* (induks hidup, bukan spam tersembunyi).
- 🟨 **1.000 tagar sosial** — dari `#DIGIMANID` sampai `#PendirianPerkumpulanSalatiga` — siap panen untuk konten media sosial.
- ✅ Nol duplikat, urut prioritas: **entitas → layanan → long-tail → kombinasi lokal**.

### 🕸️ Entity Graph JSON-LD (`@graph` 7+ node)
`Organization` (DIGIMAN + TopKonsultan) · `Brand` (Santri Angon) · `Person` (Gugun Gunara + Muhammad Lutfi Azmi) · `WebSite` · `ProfessionalService` — **saling terhubung via `@id` + `sameAs` ke 6 profil sosial** → strategi *knowledge panel*.

### ⭐ Rich Result Booster
| Schema | Sumber | Efek di Google |
|---|---|---|
| `FAQPage` | FAQ database | Tanya-jawab terpasang di hasil pencarian |
| `AggregateRating` + `Review` | Testimoni asli | ⭐ Bintang di SERP |
| `ItemList` + `Service` | Katalog layanan | Pemetaan produk-layanan |
| `OfferCatalog` + harga | 5 paket PGA | Informasi investasi terstruktur |
| `BlogPosting` | Setiap artikel blog | Atribusi penulis ganda |

### 🖼️ & 🗺️ Infrastruktur Teknis
- **OG image dinamis 1200×630** — digambar kode (`next/og`), branded penuh, selalu segar.
- `sitemap.xml` dengan **sinyal freshness dari blog terbaru** · `robots.txt` cerdas · `feed.xml` RSS · `llms.txt` untuk agen AI · PWA `manifest.webmanifest` · metadata lengkap (OG/Twitter card, canonical, keywords, authors).

<div align="center">

> ### 📈 Cara Naik di Google
> **1.** Daftarkan situs di [Google Search Console](https://search.google.com/search-console) → submit `https://digiman.id/sitemap.xml`
> **2.** Minta indexing untuk `https://digiman.id/` (URL Inspection → Request Indexing)
> **3.** Bagikan link (dengan OG card cantik) ke 6 media sosial → crawler mengikuti `sameAs` & membangun entitas

</div>

---

## 🔌 API & Observability & Keamanan

### 📡 Endpoint Publik

| Endpoint | Method | Fungsi |
|---|---|---|
| `/api/health` | GET | **Observability** — 200 `db:"ok"` / 503 `db:"down"` + versi + uptime (untuk uptime monitor) |
| `/api/gunara` | GET | Data Gunara OS (domain, dokumen, paket) |
| `/api/blog` | GET | Artikel blog (pagination) |
| `/api/team` | GET | Anggota tim — **POST/DELETE wajib sesi admin** |
| `/api/proposals` | POST · GET | Proposal Studio — buat penawaran (DRAFT) & baca via kode |
| `/api/contact` · `/api/genesis-contact` | POST | Form kontak (honeypot + validasi) → kotak masuk `/admin/pesan` |
| `/api/chat` | POST | DigiAI Assistant (LLM + riwayat sesi 12 pesan) |
| `/api/track` | POST | Analytics halaman |
| `/api/auth/*` | login/logout/me | Sesi panel admin (cookie `gunara_admin`) |
| `/api/client-auth/*` | register/login/logout/me | Sesi Portal Klien (cookie klien terpisah) |
| `/api/admin/*` (17 grup) | CRUD | Panel admin — **semua dijaga middleware + `requireAdmin`/`requireWrite` + audit log** |

### 🚦 Rate Limiting (anti flood & brute force)

Semua endpoint tulis publik terlindungi in-process fixed-window (`src/lib/rate-limit.ts`, `429 + Retry-After`):

| Endpoint | Limit |
|---|:---:|
| `/api/contact` · `/api/genesis-contact` | 5/menit/IP |
| `/api/proposals` | 3/menit/IP |
| `/api/chat` | 10/menit/IP |
| `/api/client-auth/register` | 3/menit/IP |
| `/api/auth/login` · `/api/client-auth/login` | 8 percobaan / 5 menit per IP+identitas + jeda 500 ms |
| `/api/track` | guard internal sendiri |
| `/api/admin/*` | sesi wajib (middleware) + `canWrite` per kapabilitas |

### 📊 Observability

- **`/api/health`** — kontrak uptime monitor: `200` saat database terjangkau, `503` + `status:"degraded"` saat tidak (situs publik tetap hidup lewat fallback statis — alarm bisa bertingkat).
- **Halaman `/status`** — panel publik (noindex): status keseluruhan, database, versi aplikasi, uptime proses, kode HTTP — refresh otomatis 30 detik, statis penuh saat build.

### 🛡️ Keamanan Berlapis

| Lapisan | Implementasi |
|---|---|
| Auth admin | Password hash di DB + sesi cookie httpOnly + audit log `logActivity` |
| Auth klien | Terpisah (`CLIENT_SESSION_COOKIE`), register mandiri terbatas rate limit |
| Middleware | `/admin/*` & `/api/admin/*` wajib sesi; `/dashboard` wajib sesi klien |
| Rate limit | Lihat tabel di atas |
| Security headers | HSTS preload, nosniff, Referrer-Policy, Permissions-Policy |
| CSP | **Report-Only aktif** (langkah bertahap → blocking setelah log bersih); `frame-ancestors *` menjaga panel preview |
| RFC 9116 | `/.well-known/security.txt` — kanal pelaporan resmi |
| Kerentanan | [SECURITY.md](./SECURITY.md) — email `halo@digiman.id` subjek `[SECURITY]`, respons 3×24 jam |

---

## 👑 Entitas & Kredit

| Entitas | Peran |
|---|---|
| 🏢 **PT Digital Bisnis Manajemen** — [digiman.id](https://digiman.id) | Badan penyelenggara DIGIMAN.ID |
| 🌏 **PT Top Konsultan Internasional** — [topkonsultan.web.id](https://topkonsultan.web.id) | Sponsor & kurasi konsultan |
| 🕌 **Santri Angon** | Komunitas pendukung sistem |
| 👤 **Gugun Gunara** | Pendiri & Direktur Utama |
| 👨‍💻 **Muhammad Lutfi Azmi** (prabudanling) | Arsitek Digital & Pengembang Gunara OS |

```
by Gugun Gunara · Muhammad Lutfi Azmi (prabudanling) · Santri Angon ·
PT Top Konsultan Internasional (topkonsultan.web.id) ·
digiman.id — PT Digital Bisnis Manajemen — support system ini
```

## 🌐 Jejak Sosial Resmi

<div align="center">

[![Facebook](https://img.shields.io/badge/Facebook-%40bossdanling-1877F2?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/bossdanling)
[![X](https://img.shields.io/badge/X-%40gunzz__krenzz-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/gunzz_krenzz)
[![Instagram](https://img.shields.io/badge/Instagram-%40prabudanling-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/prabudanling)
[![TikTok](https://img.shields.io/badge/TikTok-%40gunaracorp-000000?style=for-the-badge&logo=tiktok&logoColor=white)](https://www.tiktok.com/@gunaracorp)
[![Threads](https://img.shields.io/badge/Threads-%40prabudanling-000000?style=for-the-badge&logo=threads&logoColor=white)](https://www.threads.com/@prabudanling)
[![Reddit](https://img.shields.io/badge/Reddit-u%2Fprabudanling-FF4500?style=for-the-badge&logo=reddit&logoColor=white)](https://www.reddit.com/user/prabudanling/)

</div>

---

## 🚀 Menjalankan Proyek

```bash
# 0. Salin environment variables
cp .env.example .env

# 1. Instal dependensi
bun install

# 2. Siapkan skema + client database (SQLite + Prisma)
bun run db:push
bunx prisma generate

# 3. Isi data awal (layanan, testimoni, FAQ, 165 dokumen Gunara OS, BusinessUnit, Insight)
bun run db:seed   # scripts/seed-gunara.ts — idempotent, tidak menimpa hasil edit admin

# 4. Jalankan server pengembangan
bun run dev       # → http://localhost:3000

# 5. Kualitas kode (wajib hijau sebelum push)
bun run lint      # ESLint — harus exit 0
bunx tsc --noEmit # TypeScript strict — 0 error
```

### 🛟 Pemulihan & Backup Database (penting!)

Seluruh isi database diekspor ke `db/backup.json` (teks, ikut di-commit):

```bash
bun run db:backup   # ekspor semua tabel → db/backup.json
bun run db:restore  # pulihkan persis seperti saat backup (hapus + isi ulang)
```

Bila environment baru ter-reset: `bun install && bun run db:push && bun run db:restore` → situs kembali 100% seperti semula.

### 🔐 Akses Panel Admin

- URL: `https://digiman.id/admin` (login di `/admin/login`)
- Password default: tercatat pada tabel `SiteSetting` database (nilai awal `gunara165`) — **segera ganti setelah go-live**.
- Sesi disimpan pada cookie aman `gunara_admin`; semua aksi admin tercatat di log aktivitas.
- Lupa password? Jalankan `bun run db:admin:reset` (env `ADMIN_USERNAME`/`ADMIN_PASSWORD`) untuk membuat ulang akun admin terdokumentasi.

---

## 🗺️ Peta Rute (App Router Nyata)

Situs memakai **rute kanonik App Router** (bukan hash-router lagi) — migrasi selesai sejak Genesis Stage 3; slug layanan lama diarahkan **redirect 301**.

| Rute | Isi |
|---|---|
| `/` | Landing lengkap 15 seksi + Direktori SEO Hub |
| `/genesis` | 🧬 Konsep induk Genesis — ink × capital gold, 5 unit bisnis DB-driven, visi 2125 |
| `/gunara-os` | Penjelajah Gunara OS — 20 domain × 165 dokumen × 4 tier |
| `/layanan` · `/layanan/{slug}` | Indeks & halaman editorial per layanan |
| `/paket-harga` | Paket & harga (satu sumber kebenaran: `src/lib/catalog.ts`) |
| `/blog` · `/blog/{slug}` | Indeks & pembaca artikel dwibahasa |
| `/faq` · `/kontak` · `/tentang-kami` · `/legalitas` | Halaman pendukung + JSON-LD |
| `/proposal` | Studio penawaran + ekspor PDF |
| `/katalog-whatsapp` | Katalog WhatsApp Business — 165 tombol salin + CSV impor massal |
| `/dashboard` | ⭐ **Portal Klien** — register & login mandiri + dashboard 30 fitur premium |
| `/admin` · `/admin/login` | 🔐 Panel admin + Analytics Mission Control |
| `/status` | 📊 Status sistem publik (health, versi, uptime) |
| `/kebijakan-privasi` · `/syarat-ketentuan` | Halaman legal |
| `/sitemap.xml` · `/robots.txt` · `/feed.xml` · `/llms.txt` · `/.well-known/security.txt` | Infrastruktur mesin pencari & agen AI |

---

## 🚢 Deployment — Vercel + Dual-Mode DB

Satu kode, dua mode database — dipilih otomatis oleh adapter (`src/lib/db.ts` + `prisma.config.ts`):

| Mode | Trigger | Skema | Kegunaan |
|---|---|---|---|
| **PostgreSQL** | env `POSTGRES_URL` ada | `prisma/schema.prisma` | Produksi Vercel (PrismaPg) |
| **SQLite file** | tanpa `POSTGRES_URL` | schema diturunkan otomatis | Dev lokal & build Vercel tanpa DB |

**Jalur build Vercel (`scripts/vercel-build.mjs`, guard `VERCEL=1`):** tanpa DB runtime → `prisma db push` (SQLite lokal) + `db:restore` dari `db/backup.json` → **335+ halaman diprerender dengan data asli** → file `db/` ikut ter-bundle ke Lambda (`outputFileTracingIncludes`) sehingga fitur dinamis tetap hidup.

| Environment Variable | Fungsi |
|---|---|
| `POSTGRES_URL` | Database produksi (Prisma Postgres/Supabase) |
| `DATABASE_URL` | SQLite file (dev lokal — lihat `.env.example`) |
| `AUTH_SECRET` | Kunci signing sesi admin & klien (wajib, tidak pernah di-commit) |
| `VERCEL` | Flag otomatis Vercel — mengaktifkan jalur build tanpa-DB |

CI GitHub Actions (`lint · typecheck · build`) wajib hijau di setiap push ke `main`.

---

## 🗂 Struktur Proyek

```
digiman.id/
├── 📂 .github/                  # CI (lint·typecheck·build), template PR & issue, dependabot
├── 📂 prisma/                   # Skema database (27 model, dual-mode SQLite/Postgres)
├── 📂 db/                       # File SQLite + backup.json (regenerasi: db:push + db:restore)
├── 📂 scripts/                  # Seed 165 dokumen + seed gunara + db-backup/restore + vercel-build
├── 📂 docs/                     # DATA-MODEL.md · GENESIS-HOLDING.md · PGA165-master-architecture.md
├── 📂 public/                   # Logo, artwork, robots, .well-known/security.txt
├── 📄 ARCHITECTURE.md           # 🏛 Master architecture, security §8, roadmap §10, debts §11
├── 📄 SECURITY.md · CONTRIBUTING.md · CHANGELOG.md · LICENSE
├── 📄 worklog.md                # 🧾 Riwayat lengkap seluruh sesi pengembangan (indeks di atas)
├── 📄 next.config.ts            # Security headers + CSP Report-Only + redirects 301 + tracing db/
├── 📄 src/middleware.ts         # Gerbang sesi: /admin/*, /api/admin/*, /dashboard
└── 📂 src/
    ├── 📂 app/                  # App Router — semua rute kanonik (lihat Peta Rute)
    │   ├── api/                 # 14 grup endpoint (health, gunara, contact, admin, auth, …)
    │   ├── genesis/ · genesis.css   # Konsep induk ink × capital gold (tema ter-scope)
    │   ├── admin/ · dashboard/  # Panel admin & Portal Klien
    │   ├── status/              # Panel status publik (noindex)
    │   ├── sitemap.ts · robots.ts · manifest.ts · feed.xml · llms.txt
    │   └── opengraph-image.tsx  # OG card dinamis 1200×630 (next/og)
    ├── 📂 lib/
    │   ├── brand.ts             # Sumber tunggal identitas & sosial
    │   ├── seo-keywords.ts      # 🔥 Korpus 1.000 kata kunci + 1.000 tagar
    │   ├── catalog.ts           # Satu sumber kebenaran harga (Desember 2026)
    │   ├── business-data.ts     # getBusinessUnits/getInsights — DB-first + fallback statis
    │   ├── rate-limit.ts        # Rate limiter + helper clientIpFrom
    │   ├── admin-guard.ts       # requireAdmin/requireWrite + logActivity
    │   ├── db.ts                # Dual-mode adapter (Postgres ↔ SQLite)
    │   ├── i18n.tsx             # LocaleProvider ID/EN
    │   └── proposal-calc.ts     # Kalkulator penawaran + addon
    ├── 📂 content/holding.ts    # Single source of truth konsep Genesis
    └── 📂 components/
        ├── 📂 digiman/          # Landing + section konsep genesis (ecosystem, dewan, visi-2125, …)
        ├── 📂 genesis/          # Hero, services, contact khas ink × gold
        ├── 📂 dashboard/        # ⭐ Portal Klien (30 fitur premium)
        ├── 📂 gunara/ · 📂 blog/ · 📂 proposal/
        └── 📂 admin/            # Panel admin lengkap (konten + bisnis + insight + pesan)
```

## 🏗 Arsitektur (Alur Data)

```mermaid
flowchart LR
    A[Pengunjung] --> B["Next.js 16 App Router<br/>335+ halaman statis"]
    B --> C{"Dual-mode DB"}
    C -->|POSTGRES_URL| D[(Prisma + PostgreSQL<br/>produksi Vercel)]
    C -->|DATABASE_URL| E[(Prisma + SQLite<br/>dev & backup file)]
    B --> F["Fallback statis —<br/>halaman tak pernah mati"]
    B --> G["Observability:<br/>/api/health + /status"]
    B --> H["SEO Layer:<br/>JSON-LD @graph + 1.000 keywords<br/>OG dinamis + sitemap"]
    B --> I["Keamanan:<br/>rate limit per-route<br/>CSP Report-Only · security.txt"]
    J["Panel Admin /admin<br/>sesi + audit log"] --> D
    K["Portal Klien /dashboard<br/>sesi mandiri"] --> D
```

---

## 🧱 Data Model — 27 Tabel Prisma

Blueprint lengkap di [docs/DATA-MODEL.md](./docs/DATA-MODEL.md). Ringkasan per kelompok:

| Kelompok | Model |
|---|---|
| **Konten publik** | `Service` · `Testimonial` · `Faq` · `Office` · `BlogPost` · `Post` · `GunaraPackage` · `PgaDomain` · `PgaDocument` · `TeamMember` · `BusinessUnit` 🆕 · `Insight` 🆕 · `SectionConfig` · `MediaAsset` · `SiteSetting` |
| **Interaksi pengunjung** | `ContactMessage` · `ChatLog` · `Proposal` · `PageView` |
| **Portal Klien** | `ClientUser` · `ClientProject` · `Invoice` · `ActivityEvent` · `Meeting` |
| **Admin & keamanan** | `AdminUser` · `AdminSession` · `ActivityLog` (audit trail) |

`BusinessUnit` & `Insight` adalah tuntasnya **Genesis Stage 2** — konten holding yang hidup, dikelola dari panel, dengan fallback statis sebagai jaring pengaman.

---

## 🗺️ Roadmap Genesis

Detail lengkap di [ARCHITECTURE.md §10](./ARCHITECTURE.md). Status saat ini:

| Stage | Isi | Status |
|---|---|---|
| **1** | Tata kelola repo (CI, template, LICENSE, SECURITY/CONTRIBUTING/CHANGELOG/ARCHITECTURE), security headers, section Arsitektur Holding | ✅ |
| **2** | Data model holding (`BusinessUnit` + `Insight`) + Admin CRUD + `/genesis` DB-driven dengan fallback statis | ✅ |
| **3** | App Router nyata + rate limiting seluruh endpoint tulis publik | ✅ |
| **4** | Portal Klien (sesi mandiri) + audit log + CSP (Report-Only → blocking menyusul) | ✅ |
| **5** | PostgreSQL (✅ dual-mode), observability (✅ `/api/health` + `/status`), **quality gate mutlak** (✅ Vitest 30 uji + `ignoreBuildErrors:false` — 0.23.0), Supabase Storage ⏳, i18n lanjutan ⏳ | 🌱 |

## 📜 Riwayat Update (Changelog)

Rincian teknis tiap rilis: [CHANGELOG.md](./CHANGELOG.md) · riwayat sesi lengkap: [worklog.md](./worklog.md)

| # | Upgrade | Status |
|:---:|---|:---:|
| 1 | Fondasi Next.js 16 + Prisma + seed database | ✅ |
| 2 | Landing premium "7 Lapis Langit" multi-seksi dari database | ✅ |
| 3 | Sistem i18n ID/EN + persistensi preferensi | ✅ |
| 4 | **Gunara OS** — 20 domain × 165 dokumen × 4 tier + 5 paket PGA | ✅ |
| 5 | Blog dinamis dwibahasa + pembaca artikel | ✅ |
| 6 | Proposal Studio — wizard, kalkulator addon, penawaran | ✅ |
| 7 | Panel Admin penuh (layanan, testimoni, FAQ, kantor, blog, paket) | ✅ |
| 8 | DigiAI Assistant + integrasi WhatsApp | ✅ |
| 9 | Fix hydration (timezone WIB) + **PDF A4 sempurna** (print CSS overhaul) | ✅ |
| 10 | **Branding & Entity SEO** — JSON-LD graph 7 entitas, footer kredit, 6 sosial, sitemap, manifest, robots | ✅ |
| 11 | Marquee diperlambat ke zona premium (120s/150s) + aksesibilitas `prefers-reduced-motion` | ✅ |
| 12 | 🔥 **SEO GOD MODE TIER MAX** — korpus 1.000 kata kunci + 1.000 tagar, SEO Hub dirender, FAQPage + Review + ItemList JSON-LD, OG image dinamis, sitemap freshness, README mahakarya ini | ✅ |
| 13 | Tombol "Unduh Kode Sumber" di footer + snapshot zip — *dihapus kembali di #18* | ↩️ |
| 14 | 🧹 **Repo Hygiene siap-GitHub** — untrack `.env`/db binary/sampah sandbox, `.gitignore` diperkuat, `.env.example`, `db:seed`, dokumen master PGA-165 → `docs/` | ✅ |
| 15 | 🚀 **DASHBOARD ERA** — **Portal Klien futuristik `#/dashboard` (30 fitur premium)**: command palette ⌘K, jam WIB live, progress ring 165 dok, health score, milestone timeline, invoice + grafik pembayaran, chat tim, achievements, OKR tracker, print/PDF, dark/light, ID/EN — **+ Admin Analytics "Mission Control"**: KPI pendapatan real-time, 3 grafik recharts, feed aktivitas klien. Skema baru `ClientProject`/`Invoice`/`ActivityEvent`/`Meeting` + seed + API | ✅ |
| 16 | 🛟 **Sistem Backup/Restore Database** — `db:backup`/`db:restore`, `db/backup.json` di-commit, pemulihan bencana anti-reset-sandbox | ✅ |
| 17 | 🏛 **LEGACY 17 TAHUN** — timeline "Legalitas Kami Muda. Keahlian Kami 17 Tahun.": McKinsey & Company 2009 → praktik independen 2013 → PT 2022 → era digiman.id; badge hero, stat 17+ tahun, JSON-LD foundingDate + bio pendiri, DigiAI cerdas sejarah | ✅ |
| 18 | 🗑️ **Siap-GitHub Murni** — tombol unduh kode sumber dihapus dari footer (diganti badge resmi → repo GitHub), snapshot zip & script `zip:source` dihapus dari repo | ✅ |
| 19 | 🏛 **GENESIS STAGE 1 — HOLDING MODE** — section **Arsitektur Holding** `#holding` (kartu induk + 4 pilar ekosistem + tata kelola, ID/EN), security headers, `ARCHITECTURE.md` · `SECURITY.md` · `CONTRIBUTING.md` · `CHANGELOG.md` · `LICENSE`, GitHub Actions CI (lint·typecheck·build), template PR & issue, Dependabot | ✅ |
| 20 | 🟢 **KATALOG WHATSAPP BUSINESS & 33 LAYANAN** — migrasi slug v3 (10 slug diselaraskan dengan pustaka konten editorial → 11 layanan kembali kaya konten), 6 layanan baru (Legal Drafting, Aplikasi Sistem, **WhatsApp Business API**, **Google Business Profile**, **Marketplace & TikTok Shop**, **Branding Katalog**) + konten landing lengkap, halaman **`/katalog-whatsapp`** (165 tombol salin + CSV impor massal + gambar persegi 1024×1024 per layanan), redirect 301 slug lama | ✅ |
| 21 | 🔐 **GERBANG PORTAL KLIEN** — register & login mandiri untuk Portal Klien `#/dashboard`: akun klien dibuat sendiri, sesi cookie aman, validasi zod + React Hook Form, alur register → me → dashboard → logout terverifikasi E2E | ✅ |
| 22 | 💰 **UPDATE HARGA DESEMBER 2026** — pendirian PT mulai **Rp 7 jt** (modal dasar < Rp 5 M) / **Rp 9,5 jt** (modal dasar > Rp 5 M), **perubahan alamat PT Rp 5 jt**, **pendirian CV Rp 4 jt** — 13 titik harga di 7 file tersinkron satu sumber kebenaran (`src/lib/catalog.ts`) + FAQ JSON-LD ikut otomatis | ✅ |
| 23 | 🧹 **SEMPURNA SEBELUM RELAUNCH** — `tsc --noEmit` 0 error seluruh repo, ESLint exit 0, **E2E 32/32 PASS** (15 halaman publik + gerbang portal klien + admin), util reset password admin `db:admin:reset`, worklog lengkap | ✅ |
| 24 | 🧬 **KONSOLIDASI REPO SATU MAIN** — seluruh 10 branch side (8 dependabot + `master` + vercel-analytics) digabung ke `main` lalu dihapus → riwayat tunggal tanpa dualisme; dependensi termutakhir (`@hookform/resolvers` 7.0.9 · `@mdxeditor/editor` 4.5.0 · `react-hook-form` 7.92.0 · `react-resizable-panels` 4.26.0 · `@types/react` 19.3.3) terverifikasi lint·typecheck·build hijau; **proteksi branch `main` aktif** (anti force-push & penghapusan) | ✅ |
| 25 | 🏗 **GENESIS STAGE 2 — ARSITEKTUR HOLDING DB-DRIVEN** — model `BusinessUnit` + `Insight` (docs/DATA-MODEL.md), panel admin `/admin/bisnis` & `/admin/insight` (CRUD + urutan + featured + audit log), `/genesis` kini membaca database dengan fallback statis (halaman tak pernah mati), backup/restore mencakup kedua model, versi disinkronkan ke **0.21.0** | ✅ |
| 26 | 🧬 **HOUSEKEEPING SATU BRANCH** — verifikasi ulang & finalisasi kondisi **hanya `main`**: ref basi lokal di-prune, API GitHub = `["main"]` saja, lokal ≡ remote di `4d3cd0c`, tanpa commit tertinggal — versi disinkronkan ke **0.21.1** | ✅ |
| 27 | 🧬 **GENESIS STAGE 3 — OBSERVABILITY & PENGUASAAN ENDPOINT** — `/api/health` + halaman `/status` (auto-refresh 30 dtk), rate limit 4 endpoint publik (contact/proposals/chat/register), lubang keamanan `POST`/`DELETE /api/team` tanpa auth ditutup `requireWrite`, CSP Report-Only + `security.txt` RFC 9116 — versi **0.22.0** | ✅ |
| 28 | 📚 **README & WORKLOG SUPER LENGKAP** — README direnovasi total: badge CI + versi, seksi **Genesis Holding**, **API & Observability & Keamanan** (endpoint + tabel rate limit + security berlapis), **Peta Rute** diperbarui ke App Router nyata, **Deployment dual-mode DB**, **Data Model 27 tabel**, **Roadmap Genesis**; worklog diberi **Peta Riwayat Super Lengkap** (indeks 56 entri + kronologi 4 era) — versi **0.22.1** | ✅ |
| 29 | 🛡 **QUALITY GATE MUTLAK — STAGE 5 LANJUTAN** — debt #1 dilunasi: `ignoreBuildErrors: false` (kesalahan tipe kini menggagalkan build produksi), **Vitest 30/30** menjaga SEO 1.000+1.000 · rate limit · kalkulator penawaran · janji harga katalog; CI kini **Lint · Typecheck · Test · Build** — versi **0.23.0** | ✅ |
| 30 | 🐞 **BUG SWEEP RUNTIME — FIX SEMUA BUG** — smoke test 21 endpoint API publik: `/api/contact` & `/api/chat` **500→400** untuk body bukan-JSON, `sessionId` chat di-cap 64 karakter, `/api/track` migrasi ke limiter bersama Stage 3 (bucket tanpa pembersihan = kebocoran memori), 14 rute admin seragam aman-parse; **+5 uji regresi (total 35)** — versi **0.23.1** | ✅ |

---

## ✅ Jaminan Kualitas

- 🧪 TypeScript `strict` — `tsc --noEmit` bersih pada seluruh `src/`
- 🧬 **Vitest 30/30 PASS** — unit test gerbang mutlak menjaga korpus SEO (determinisme, 1.000+1.000), rate limiter, kalkulator penawaran & janji harga katalog
- 🧹 ESLint exit 0 — aturan React modern (`react-hooks/set-state-in-effect` dkk.) aktif
- 🤖 **CI GitHub Actions** — lint·typecheck·build wajib hijau di setiap push ke `main`
- 🖥️ Terverifikasi end-to-end dengan browser automation: **32/32 PASS** (Desember 2026) — render, interaksi, PDF, JSON-LD, responsivitas mobile/desktop, gerbang portal klien & admin
- 🚦 **E2E keamanan & observability (Stage 3)** — rate limit 429 tepat di percobaan ke-6, endpoint tanpa auth = 401, `/api/health` 200 `db:"ok"`, header CSP terpasang
- 🦴 Bebas hydration mismatch (semua tanggal dipatok `Asia/Jakarta`, korpus SEO deterministik)
- ♿ Aksesibilitas: semantik HTML, ARIA, `prefers-reduced-motion`, target sentuh ≥44px

---

<div align="center">

> *"Legalitas adalah tangganya, digitalisasi adalah sayapnya —*
> *biarkan bisnismu naik ke 7 lapis langit."*

**— Gugun Gunara, Pendiri DIGIMAN.ID**

<img src="https://img.shields.io/badge/©%202026-PT%20Digital%20Bisnis%20Manajemen-050d0a?style=for-the-badge&labelColor=050d0a" />
<img src="https://img.shields.io/badge/×-PT%20Top%20Konsultan%20Internasional-f2c14e?style=for-the-badge&labelColor=050d0a" />

**Made with 🔥 by Muhammad Lutfi Azmi (prabudanling) · Powered by Gunara OS**

</div>
