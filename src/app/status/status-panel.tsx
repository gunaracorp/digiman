"use client";

import { useCallback, useEffect, useState } from "react";

type Health = {
  status: "ok" | "degraded";
  db: "ok" | "down";
  version: string;
  uptime: number;
  timestamp: string;
};

function fmtUptime(sec: number): string {
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (d > 0) return `${d} hari ${h} jam`;
  if (h > 0) return `${h} jam ${m} menit`;
  return `${m} menit`;
}

/**
 * Panel status publik — mengambil /api/health tiap 30 detik dari browser,
 * jadi halaman ini statis penuh saat build (nol ketergantungan DB runtime)
 * dan tetap tampil walau aplikasi/DB sedang bermasalah.
 */
export default function StatusPanel() {
  const [health, setHealth] = useState<Health | null>(null);
  const [httpStatus, setHttpStatus] = useState<number | null>(null);
  const [checkedAt, setCheckedAt] = useState<string>("");

  const loadHealth = useCallback((): Promise<void> => {
    // Promise chain (bukan async/await): aturan react-hooks/set-state-in-effect
    // menandai setState di blok try/await, sementara callback .then/.catch
    // dianggap posisi asinkron yang sah — pola yang sama dipakai os-explorer.
    return fetch("/api/health", { cache: "no-store" })
      .then((res) => {
        setHttpStatus(res.status);
        return res.json();
      })
      .then((data) => {
        setHealth(data as Health);
        setCheckedAt(new Date().toLocaleTimeString("id-ID"));
      })
      .catch(() => {
        setHttpStatus(0);
        setCheckedAt(new Date().toLocaleTimeString("id-ID"));
      });
  }, []);

  useEffect(() => {
    void loadHealth();
    const t = setInterval(() => void loadHealth(), 30_000);
    return () => clearInterval(t);
  }, [loadHealth]);

  const allOk = httpStatus === 200 && health?.status === "ok";

  return (
    <main className="min-h-screen bg-[#050d0a] px-4 py-16 text-white">
      <div className="mx-auto w-full max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400/80">
          Observability
        </p>
        <h1 className="mt-2 text-3xl font-bold">Status Sistem DIGIMAN.ID</h1>
        <p className="mt-2 text-sm text-white/60">
          Pemantauan langsung kesehatan aplikasi &amp; database. Diperbarui otomatis setiap 30 detik.
        </p>

        <div
          className={`mt-8 rounded-2xl border p-6 ${
            allOk ? "border-emerald-500/40 bg-emerald-500/10" : "border-amber-500/40 bg-amber-500/10"
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`inline-block h-3 w-3 rounded-full animate-pulse ${
                allOk ? "bg-emerald-400" : "bg-amber-400"
              }`}
            />
            <span className="text-lg font-semibold">
              {health === null
                ? "Memeriksa…"
                : allOk
                  ? "Semua sistem operasional"
                  : "Sebagian sistem terganggu (mode degraded)"}
            </span>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
            <div className="rounded-xl bg-black/30 p-4">
              <dt className="text-white/50">Database</dt>
              <dd className="mt-1 font-semibold">
                {health ? (health.db === "ok" ? "Terhubung" : "Tidak terjangkau") : "—"}
              </dd>
            </div>
            <div className="rounded-xl bg-black/30 p-4">
              <dt className="text-white/50">Versi aplikasi</dt>
              <dd className="mt-1 font-semibold">{health?.version ?? "—"}</dd>
            </div>
            <div className="rounded-xl bg-black/30 p-4">
              <dt className="text-white/50">Uptime proses</dt>
              <dd className="mt-1 font-semibold">{health ? fmtUptime(health.uptime) : "—"}</dd>
            </div>
            <div className="rounded-xl bg-black/30 p-4">
              <dt className="text-white/50">Kode HTTP terakhir</dt>
              <dd className="mt-1 font-semibold">
                {httpStatus === 0 ? "Jaringan gagal" : (httpStatus ?? "—")}
              </dd>
            </div>
          </dl>
        </div>

        <p className="mt-6 text-xs text-white/40">
          Pemeriksaan terakhir: {checkedAt || "—"} · Sumber data: <code>/api/health</code> ·
          Situs publik berjalan dengan fallback statis dan tetap dapat diakses walau status di
          sini &quot;degraded&quot;.
        </p>
      </div>
    </main>
  );
}
