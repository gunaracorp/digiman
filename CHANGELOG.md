# Changelog

Semua perubahan penting pada DIGIMAN.ID didokumentasikan di file ini.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id/1.1.0/);
versioning [Semantic Versioning](https://semver.org/lang/id/).

## [Unreleased]

### [0.23.1] — 2026-12-18: Bug Sweep Runtime — Fix Semua Bug

### Fixed

- **`/api/contact` & `/api/chat`**: body bukan-JSON menghasilkan **500**
  (parse error tertelan catch generik) — kini **400** rapi via idiom resmi
  repo `req.json().catch(() => ({}))` lalu validasi normal. Ditemukan lewat
  smoke test runtime 21 endpoint publik.
- **`/api/chat` — `sessionId` tanpa batas**: input user langsung dipakai di
  query + insert `chatLog` tanpa cap = vektor pembengkakan baris DB; kini
  dipotong 64 karakter.
- **`/api/track` — limiter inline duplikat**: Map sendiri TANPA pembersihan
  bucket (kebocoran memori jangka panjang) + `clientIp` duplikat — Stage 3
  sudah membuat modul bersama tapi track tak ikut dimigrasi; kini memakai
  `src/lib/rate-limit.ts` (30/menit/IP, memori terjaga, perilaku beacon
  lenien dipertahankan).
- **14 rute admin + `/api/team`**: pola parse JSON telanjang yang sama
  (500 bagi admin yang mengirim body rusak) — dirapikan seragam ke idiom
  aman; `genesis-contact` terbukti sudah benar (try parse khusus → 400),
  tidak diubah.

### Added

- **5 uji regresi baru** (`tests/api.malformed-json.test.ts`, total 35):
  handler route dipanggil langsung dengan body rusak → wajib 400
  (track tetap 200 — beacon analitik memang lenien by design).

### Verified

- Smoke test 21 endpoint publik: sitemap/robots/status/genesis/layanan 200;
  405/401/404 rapi; **nol 500 tersisa** · Vitest **35/35 PASS** · ESLint 0 ·
  `tsc --noEmit` 0 error · build produksi sukses (178 halaman statis).


### [0.23.0] — 2026-12-18: Quality Gate Mutlak (Genesis Stage 5 Lanjutan)

### Added

- **Vitest test suite** (30 uji, `bun run test`, <1 dtk) menjaga janji-janji
  publik dari regresi: SEO God Mode (tepat 1.000+1.000, nol duplikat,
  **deterministik** di evaluasi modul ulang), rate limiter (blokir tepat di
  limit+1 + retryAfter, reset jendela, isolasi kunci, clientIpFrom),
  kalkulator proposal (PGA-72 = 68,4 jt · PGA-165 + 2 add-on = 153,2 jt,
  durasi kustom, tier P0→P3, kode PNW, tanggal WIB anti-hydration),
  katalog (166 layanan slug unik + janji harga Desember 2026: PT 7 jt ·
  CV 4 jt · perubahan alamat PT 5 jt).
- CI: step **Test unit** wajib hijau sebelum build — job kini
  **Lint · Typecheck · Test · Build**.

### Changed

- **Debt #1 ARCHITECTURE.md §11 dilunasi**: `typescript.ignoreBuildErrors`
  true → **false** — kesalahan tipe kini MENGGAGALKAN build produksi,
  bukan lagi hanya pagar `tsc --noEmit` terpisah di CI.

### Verified

- Vitest 30/30 PASS · ESLint exit 0 · `tsc --noEmit` 0 error · build
  produksi sukses dengan gerbang tipe aktif (335+ halaman statis utuh).
- Keputusan terdokumentasi: CSP tetap Report-Only — blocking butuh nonce
  per-request yang memaksa prerender statis jadi dinamis (regresi
  performa/SEO); Supabase Storage menunggu kredensial pemilik.


### [0.22.1] — 2026-12-18: README & Worklog Super Lengkap

Rilis dokumentasi murni — nol perubahan kode. README direnovasi menjadi
dokumentasi penuh yang jujur terhadap kondisi terkini; worklog diberi peta
navigasi seluruh sejarahnya.

### Added

- **README renovasi total (316 → 460 baris, 17 seksi)**: badge CI GitHub
  Actions + versi; seksi baru **Genesis Holding Layer** (jargon, sumber data
  per section, prinsip fallback), **API & Observability & Keamanan** (12
  endpoint publik, tabel rate limit 7 lapis, security berlapis), **Peta Rute
  App Router nyata**, **Deployment dual-mode DB** + env vars, **Data Model 27
  tabel**, **Roadmap Genesis**; struktur proyek & diagram arsitektur
  diperbarui; Riwayat Update + row #28; Jaminan Kualitas + CI + E2E Stage 3.
- **Worklog "Peta Riwayat Super Lengkap"** setelah header: kronologi **4 era**
  pengembangan + **indeks 57 entri sesi** — dibangun programatik dari Task ID
  asli di file itu sendiri (bukan retyping), jadi nol entri terlewat.

### Fixed

- Utang dokumentasi README dilunasi: peta rute hash-router (`#/`·`#/admin`)
  → App Router nyata; diagram mermaid force-dynamic → arsitektur dual-mode
  DB + fallback statis + observability + keamanan; struktur proyek kini
  memuat middleware, genesis/, status/, rate-limit, admin-guard.
- Header worklog kini mencantumkan repo kanonik gunaracorp/digiman.

### Verified

- README tanpa marker sisip (0 hit), 17 seksi terindeks, riwayat row 1–28
  utuh; worklog 57 entri terindeks lengkap. Perubahan docs-only — CI
  lint·typecheck·build tetap pagar mutu di push.


### [0.22.0] — 2026-12-18: Genesis Stage 3 — Observability & Pengerasan Endpoint

Fase ketiga roadmap Genesis (ARCHITECTURE.md §10): pemantauan kesehatan yang
belum ada sama sekali, penutupan lubang keamanan endpoint warisan, dan
melunasan utang "rate limiting" & "CSP naikkan bertahap" yang tertunda
sejak Stage 1.

### Added

- **`/api/health`** — endpoint observability untuk uptime monitor: 200 +
  `db:"ok"` saat database terjangkau, 503 + `db:"down"` saat tidak; membawa
  versi aplikasi, uptime proses, dan timestamp (Cache-Control: no-store).
- **Halaman `/status`** — panel status publik (noindex) yang mengambil
  `/api/health` dari browser tiap 30 detik: statis penuh saat build, tetap
  tampil walau DB turun, menampilkan status database/versi/uptime/HTTP.
- **Rate limiting endpoint publik** (pola `rateLimit` + `Retry-After` 429):
  `/api/contact` 5/menit/IP, `/api/proposals` 3/menit/IP (Proposal Studio),
  `/api/chat` 10/menit/IP (tiap pesan memanggil LLM — biaya nyata),
  `/api/client-auth/register` 3/menit/IP (anti farm akun). Helper
  `clientIpFrom()` di `src/lib/rate-limit.ts` menyatukan ekstraksi IP yang
  sebelumnya inline berbeda-beda di tiap route.
- **CSP `Content-Security-Policy-Report-Only`** — langkah pertama "naikkan
  bertahap" sesuai catatan next.config: memetakan direktif lengkap
  (default-src self, object-src none, frame-ancestors * untuk panel preview,
  script/style inline untuk bootstrap Next + JSON-LD) tanpa memblokir apa
  pun; naik ke blocking setelah pelanggaran bersih di produksi.
- **`security.txt` (RFC 9116)** — `public/.well-known/security.txt`:
  Contact halo@digiman.id, Preferred-Languages id/en, Canonical, Expires.

### Fixed

- **SECURITY: `POST`/`DELETE /api/team` tanpa autentikasi** — endpoint
  warisan yang tidak dipanggil komponen UI mana pun (panel admin memakai
  `/api/admin/team`) memungkinkan siapa pun membuat/mengubah/menghapus
  anggota tim yang tampil publik. Kini dijaga `requireWrite(req, "team")`
  + logActivity hapus; `GET` tetap publik untuk situs. E2E: tanpa sesi
  = 401 di kedua method.

### Verified

- ESLint 0 temuan (pola promise-chain untuk fetch-on-mount mengikuti
  os-explorer), `tsc --noEmit` 0 error, build produksi sukses
  (`ƒ /api/health`, `○ /status`).
- E2E lokal: `/api/health` 200 `db:"ok"`; `/status` 200; POST `/api/contact`
  5×200 lalu ke-6 = **429**; POST/DELETE `/api/team` tanpa auth = **401**;
  header `Content-Security-Policy-Report-Only` hadir di beranda;
  `/security.txt` 200. Pesan uji rate-limit dibersihkan dari DB lokal.


### [0.21.1] — 2026-12-17: Housekeeping Repo — Satu Branch Utuh

Pemeliharaan ringan arsitektur repo: finalisasi kondisi **hanya `main`**
yang diminta pemilik, tanpa perubahan kode aplikasi.

### Fixed

- **Ref basi lokal di-prune** — remote-tracking `origin/vercel/vercel-web-analytics-integrati-s47oeg`
  (sisa snapshot clone sebelum branch dihapus) dibersihkan via `git fetch --prune`;
  verifikasi ulang lewat API GitHub: daftar branch remote = `['main']` saja.
- **Verifikasi sinkronisasi** — lokal `main` ≡ `origin/main` di SHA `4d3cd0c`
  (feat Genesis Stage 2 v0.21.0); tidak ada commit tertinggal di branch mana pun.
  Isi seluruh branch historis (10 branch lama + vercel-analytics) sudah
  tergabung/terdokumentasi sejak konsolidasi 0.20.0 & penghapusan 0.21.0.

### Verified

- `git branch -a` lokal = hanya `main`; API branch = hanya `main`;
  `git diff HEAD origin/main` = kosong (0 baris beda).


### [0.21.0] — 2026-12-17: Genesis Stage 2 — Arsitektur Holding DB-Driven

Pelaksanaan penuh Stage 2 roadmap Genesis (sebelumnya ⏳): katalog unit
holding & editorial insights kini hidup dari database dengan panel admin,
tanpa menghapus fallback statis yang menjadi desain resiliensi asli.

### Added

- **Model `BusinessUnit`** (prisma/schema.prisma) — key unik, name, tagline,
  sector, stage (Operating/Building/Genesis), description, focus (JSON),
  attributes (JSON chips metrik), order, visible; index pada `order`. Seed
  idempoten dari katalog statis `src/content/holding.ts` (5 unit).
- **Model `Insight`** — slug unik, title, excerpt, category, readMinutes,
  publishedAt, featured; index pada `publishedAt`. Seed idempoten (4 entri).
- **API admin baru** — `/api/admin/businesses` (GET/POST create-update +
  reorder) & `/[id]` DELETE, `/api/admin/insights` (GET/POST) & `/[id]`
  DELETE — semuanya di balik guard kanonik `requireAdmin`/`requireWrite`
  dengan audit log (pola `team`/`offices`).
- **Panel admin** — halaman `/admin/bisnis` (CRUD + chips metrik format
  "Label = Nilai" + toggle sembunyi + naik/turun urutan) dan
  `/admin/insight` (CRUD + toggle featured); entri nav baru di sidebar.
- **Layer data `src/lib/business-data.ts`** — `getBusinessUnits()` &
  `getInsights()` DB-first; bila DB kosong/gagal jatuh ke katalog statis
  holding.ts (halaman /genesis tidak pernah mati).
- **`/genesis` kini RSC async DB-driven** — section Ekosistem (#ekosistem),
  Portofolio Bisnis (#bisnis), dan Insights (#insights) membaca database.
- **Backup/restore** — `db-backup.ts` & `db-restore.ts` kini mencakup
  businessUnit & insight; `db/backup.json` di-regenerasi (5 unit + 4
  insight ikut ter-backup). Skrip util `scripts/restore-business-unit.ts`
  untuk memulihkan satu unit dari katalog statis.

### Fixed

- **Versi package.json tidak sinkron** — `0.2.1` (usang) diselaraskan dengan
  urutan CHANGELOG → `0.21.0`; mulai rilis ini satu sumber kebenaran versi.
- **Branch remote basi dihapus** — `vercel/vercel-web-analytics-integrati-s47oeg`
  (90ea6ea) hanya menambah `package-lock.json` yang memang sengaja tidak
  dipakai repo (bun.lock); `@vercel/analytics` sudah terpasang di main
  (commit 02278c4) → branch dihapus (SHA tercatat di worklog).

### Verified

- `tsc --noEmit` 0 error; `eslint .` exit 0; build produksi sukses (335
  halaman statis); E2E: /genesis 200 membaca DB (uji CRUD → tayang →
  pulih), API admin 401 tanpa sesi, halaman admin baru 200, 12 rute
  publik sehat.


### [0.20.0] — 2026-11-08: Dokumen Legal Lengkap (Kebijakan Privasi & S&K)

Perluasan menyeluruh kedua dokumen legal menjadi naskah berpasal penuh yang
selaras dengan hukum Indonesia, tanpa mengubah skema/pola halaman (`SECTIONS`).

### Added

- **Kebijakan Privasi & Proteksi Data Pribadi v1.0** — 18 pasal selaras UU PDP
  No. 27/2022: inventaris kategori data, dasar & tujuan pemrosesan (Pasal 20
  UU PDP), cookie, pengungkapan pihak ketiga, jadwal retensi, keamanan (acuan
  ISO/IEC 27001 & 27701), hak subjek data (Pasal 5–13 UU PDP), data pribadi
  anak (Pasal 25), transfer internasional (Pasal 55–56), notifikasi kegagalan
  perlindungan 3×24 jam (Pasal 46), dan pejabat pelaksana (Pasal 35).
- **Syarat dan Ketentuan Layanan v1.0** — 21 pasal: dasar mengikat (KUHPerdata,
  UU 8/1999, UU ITE, PP PSTE), kerangka **7 Lapis Langit Legalitas**, kewajiban
  klien, komposisi biaya (jasa / Biaya Resmi Negara / mitra), Garansi Terbit,
  pengembalian dana proporsional, kekayaan intelektual (UU 28/2014), kerahasiaan,
  batasan tanggung jawab berimbang dengan pengecualian wajib hukum, force
  majeure, pengakhiran, serta musyawarah → mediasi → BANI (UU 30/1999) tanpa
  menghapus hak konsumen (BPSK/pengadilan).
- **Arsip salinan resmi** `docs/legal/` — docx, pdf, dan markdown
  (`PRIVACY_POLICY.md` / `TERMS_AND_CONDITIONS.md`) kedua dokumen. Identitas
  resmi terisi lengkap: alamat kantor terdaftar (Kampung Gunung Guntur
  RT 022/RW 006 No. 50, Dusun Bojong, Kelurahan Padasuka, Kecamatan Sukarame,
  Kabupaten Tasikmalaya, Provinsi Jawa Barat 46464), surel halo@digiman.id,
  WhatsApp +62 813-1651-6524, nomor dokumen DBM-LGL-PRIV-001 & DBM-LGL-SNK-001,
  serta penandatangan (Gugun Gunara — Direktur Utama; Muhammad Lutfi Azmi).
- Halaman legal kini saling bertaut dan ke halaman Kontak; daftar isi dokumen
  dalam Bahasa Indonesia yang manusiawi dipertahankan di tiap halaman.

### [0.19.0] — 2026: Pre-Launch Audit — Perbaikan Menyeluruh (Zero-Bug Pass)

Audit lengkap menjelang peluncuran: type-check, lint, build produksi,
pengujian runtime seluruh halaman & API, serta uji end-to-end panel admin.

### Fixed (kritis)

- **Dua sistem auth admin digabung jadi satu.** Panel admin lama
  (hash-view `#route-admin`, cookie `gunara_admin` + password tunggal
  di `SiteSetting`) bertabrakan dengan panel baru (JWT `digiman_admin`,
  tabel `AdminUser`, RBAC SUPERADMIN/EDITOR/VIEWER). Akibatnya endpoint
  yang dijaga guard lama selalu 401 setelah login baru. Seluruh route
  `/api/admin/*` kini memakai guard kanonik (`requireAdmin`/`requireWrite`
  + audit log). Route panel lama yang mati dihapus
  (`/api/admin/auth`, `/api/admin/blog`, komponen SPA lama).
- **Panel admin tunggal.** `/admin` kini langsung ke dashboard modern
  (`/admin/beranda`). Halaman baru **/admin/penawaran** mengelola proposal
  (sebelumnya hanya ada di panel lama). Nav sidebar + command palette
  diperbarui.
- **Schema drift Prisma.** Kode admin menulis `SiteSetting` flat
  (`id: 1`, kolom `heroHeadline`…) sementara schema/DB memakai key/value →
  route hero & backup pasti error saat runtime. Keduanya ditulis ulang ke
  format key/value (backup format v3, `adminPassword` tak bisa ditimpa
  lewat berkas restore).
- **404 artikel blog.** Teaser beranda & sitemap mendaftar artikel model
  `BlogPost`, sedangkan `/blog/[slug]` hanya mencari `Post`+statis →
  6 artikel terseed 404. `blog-data.ts` kini menggabungkan tiga sumber
  (statis + `Post` + `BlogPost`) dengan konversi markdown→sections,
  tanpa duplikat slug.
- **Halaman `/proposal` & `/dashboard` 404.** Link di halaman Gunara OS
  menuju `/proposal` tidak punya halaman sungguhan. Kini ada halaman
  nyata (server shell bersama `home-shell.tsx`), tautan hash dari
  view-route ikut dinavigasikan sebagai path, dan `/proposal` masuk
  registri PAGES (footer + sitemap).
- **Struktur Perusahaan tak pernah tampil.** Komponen `TeamStructure`
  tidak pernah dirender + bug shadowing variabel `m` (framer-motion)
  menimpa parameter `.map()` → crash saat dirender. Diperbaiki; section
  `team` & `offices` kini bagian landing.
- **Landing mengabaikan Panel Admin.** Landing memakai `DEFAULT_SETTINGS`
  statis & mengabaikan urutan/visibilitas section. `getSiteData` berbasis
  DB kini menjadi sumber tunggal; landing menghormati konfigurasi
  Tata Letak Section (19 section key yang sinkron di API + site-data +
  fallback router).
- **Kotak Masuk rusak.** UI menuntut `status`/`starred` + filter
  `all|new|starred|archived` + payload `{messages,counts}`; API/schema
  hanya punya `handled`. Schema `ContactMessage` ditambah kolom
  `status` (default NEW) & `starred`; GET mendukung kedua format
  (filter baru + `?handled=` legacy). Badge unread sidebar kini berfungsi.
- **`AUTH_SECRET` fallback hardcoded** (token admin bisa dipalsukan di
  produksi) → fail-closed: produksi tanpa `AUTH_SECRET` menolak login
  admin; `.env.example` diperbarui.
- **80 error TypeScript** (memblokir `tsc --noEmit`): duplikat key di
  `ICON_MAP` services.tsx, tipe `requireWrite` (null yang tak mungkin),
  `NextRequest` stats, kontrak `OfficeItem`, dan skrip dev. Kini **0
  error** (tsc + eslint).

### Fixed (lainnya)

- Pencarian `/api/blog` kini case-insensitive di semua provider DB.
- Seed `seed-gunara.ts` memakai path relatif (bukan path absolut mesin
  lama) sehingga jalan di Vercel/server mana pun.
- `next.config.ts`: tekanan keamanan dipertahankan; komentari rencana CSP.

### Migration note

- Setelah deploy, jalankan `bunx prisma db push` pada database produksi
  untuk menambah kolom `ContactMessage.status` & `ContactMessage.starred`,
  lalu set env `AUTH_SECRET` (≥32 karakter acak) di environment produksi.

### Stage Genesis 2 (direncanakan)

- Data model holding: entity `Business`/`Venture`/`Brand` + Admin CRUD
- Angkat hash-router → App Router nyata (about, businesses, insights, careers)

## [0.18.0] — 2026: Genesis Stage 1 — Holding Mode

### Added

- **Section "Arsitektur Holding"** (`#holding`) di landing: kartu induk
  PT Digital Bisnis Manajemen + 4 pilar ekosistem (PT Top Konsultan
  Internasional, Gunara OS, Santri Angon, Platform digiman.id) + strip
  tata kelola & kepemimpinan — dwibahasa ID/EN, tautan footer baru.
- Lapisan tata kelola repositori: `ARCHITECTURE.md` (master architecture,
  sitemap, design system, roadmap), `SECURITY.md`, `CONTRIBUTING.md`,
  `LICENSE` (proprietary), `CHANGELOG.md`.
- GitHub Actions CI (`lint` + `typecheck` + `build`), template Pull Request,
  template issue (bug/feature), Dependabot.
- Security headers pada seluruh rute via `next.config.ts`
  (nosniff, SAMEORIGIN, referrer-policy, permissions-policy).

## [0.17.0] — Legacy 17 Tahun

- Timeline pengalaman `#perjalanan`: McKinsey & Company 2009 → praktik
  independen 2013 → PT 2022 → era digiman.id & Gunara OS.
- Konstanta `LEGACY` di `brand.ts` sebagai sumber tunggal narasi tahun;
  badge hero, stat 17+ tahun, JSON-LD foundingDate + bio pendiri.
- DigiAI memahami pertanyaan sejarah perusahaan.

## [0.16.0] — Sistem Backup/Restore Database

- `db:backup` / `db:restore` (`scripts/`), snapshot `db/backup.json`
  ikut di-commit → pemulihan bencana anti-reset lingkungan.

## [0.15.0] — Dashboard Era

- **Portal Klien** `#/dashboard`: 30 fitur premium — command palette ⌘K,
  jam WIB live, progress ring 165 dokumen, health score, milestone timeline,
  invoice + grafik pembayaran (recharts), chat tim, achievements, OKR,
  print/PDF, dark/light, ID/EN.
- **Admin Analytics "Mission Control"**: KPI pendapatan, 3 grafik, feed aktivitas.
- Model baru: `ClientProject`, `Invoice`, `ActivityEvent`, `Meeting` + seed + API.

## [0.13.0 – 0.14.0] — Hygiene siap-GitHub

- Untrack `.env`/biner database, `.gitignore` diperkuat, `.env.example`,
  seed idempotent (`db:seed`), dokumen master PGA-165 → `docs/`.

## [0.9.0 – 0.12.0] — Premium Polish & SEO

- Fix hydration (zona waktu WIB) + PDF A4 sempurna (print CSS overhaul).
- Branding & entity SEO: JSON-LD graph 7 entitas, kredit footer, 6 profil
  sosial, sitemap, manifest, robots, OG image dinamis.
- Marquee tempo premium (120s/150s) + aksesibilitas `prefers-reduced-motion`.
- **SEO God Mode**: korpus 1.000 kata kunci + 1.000 tagar, SEO Hub, README mahakarya.

## [0.1.0 – 0.8.0] — Fondasi

- Next.js 16 + Prisma + seed; landing premium "7 Lapis Langit" dari database.
- i18n ID/EN + persistensi preferensi.
- **Gunara OS**: 20 domain × 165 dokumen × 4 tier + 5 paket PGA.
- Blog dinamis dwibahasa; Proposal Studio (wizard + kalkulator + PDF).
- Panel Admin penuh; DigiAI Assistant + integrasi WhatsApp.

[Unreleased]: https://github.com/prabudanling/digiman.id/compare/v0.18.0...HEAD
[0.18.0]: https://github.com/prabudanling/digiman.id/releases/tag/v0.18.0
