"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Boxes,
  Loader2,
  Save,
  X,
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  EyeOff,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { PageHeader, AdminCard, FieldLabel, inputCls, btnEmerald, EmptyState } from "@/components/admin/admin-ui";

const STAGES = ["Operating", "Building", "Genesis"] as const;

interface BusinessUnit {
  id: string;
  key: string;
  name: string;
  tagline: string;
  sector: string;
  stage: string;
  description: string;
  focus: string; // JSON array string
  attributes: string; // JSON array string
  order: number;
  visible: boolean;
}

/** JSON array string → string[] (fallback []); untuk edit di form. */
function parseJsonArray(json: string): { focus: string[]; attributes: { label: string; value: string }[] } {
  try {
    const parsed = JSON.parse(json || "[]");
    const arr = Array.isArray(parsed) ? parsed : [];
    return {
      focus: arr.filter((v): v is string => typeof v === "string"),
      attributes: arr
        .filter(
          (v): v is { label: string; value: string } =>
            typeof v === "object" && v !== null && typeof (v as { label?: unknown }).label === "string"
        )
        .map((v) => ({ label: String(v.label), value: String(v.value ?? "") })),
    };
  } catch {
    return { focus: [], attributes: [] };
  }
}

/** Teks multiline (1 fokus per baris) → string[] */
function linesToArray(text: string): string[] {
  return text.split("\n").map((l) => l.trim()).filter(Boolean);
}

export default function BisnisPage() {
  const [units, setUnits] = useState<BusinessUnit[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [key, setKey] = useState("");
  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [sector, setSector] = useState("");
  const [stage, setStage] = useState<(typeof STAGES)[number]>("Building");
  const [description, setDescription] = useState("");
  const [focusText, setFocusText] = useState("");
  const [attrsText, setAttrsText] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [movingId, setMovingId] = useState<string | null>(null);

  const load = async () => {
    try {
      const res = await fetch("/api/admin/businesses", { cache: "no-store" });
      const data = await res.json();
      setUnits(data.units ?? []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setKey("");
    setName("");
    setTagline("");
    setSector("");
    setStage("Building");
    setDescription("");
    setFocusText("");
    setAttrsText("");
    setMsg(null);
  };

  const startEdit = (u: BusinessUnit) => {
    const parsed = parseJsonArray(u.attributes);
    setEditingId(u.id);
    setKey(u.key);
    setName(u.name);
    setTagline(u.tagline);
    setSector(u.sector);
    setStage((STAGES as readonly string[]).includes(u.stage) ? (u.stage as (typeof STAGES)[number]) : "Building");
    setDescription(u.description);
    setFocusText(parseJsonArray(u.focus).focus.join("\n"));
    setAttrsText(parsed.attributes.map((a) => `${a.label} = ${a.value}`).join("\n"));
    setMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const save = async () => {
    if (!key.trim() || !name.trim() || !tagline.trim() || !sector.trim() || !description.trim()) {
      setMsg({ ok: false, text: "Key, nama, tagline, sektor, dan deskripsi wajib diisi." });
      return;
    }
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/businesses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId,
          key: key.trim(),
          name: name.trim(),
          tagline: tagline.trim(),
          sector: sector.trim(),
          stage,
          description: description.trim(),
          focus: linesToArray(focusText),
          // format teks "Label = Nilai" (satu chip per baris)
          attributes: linesToArray(attrsText).map((line) => {
            const idx = line.indexOf("=");
            if (idx === -1) return { label: line, value: "" };
            return { label: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() };
          }),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal menyimpan.");
      setMsg({
        ok: true,
        text: editingId
          ? "Unit bisnis diperbarui — langsung tayang di halaman Genesis."
          : "Unit bisnis ditambahkan — langsung tayang di halaman Genesis.",
      });
      resetForm();
      await load();
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : "Gagal menyimpan." });
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    setRemovingId(id);
    try {
      const res = await fetch(`/api/admin/businesses/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Gagal menghapus.");
      await load();
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : "Gagal menghapus." });
    } finally {
      setRemovingId(null);
    }
  };

  const move = async (u: BusinessUnit, dir: -1 | 1) => {
    setMovingId(u.id);
    try {
      await fetch("/api/admin/businesses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: u.id,
          key: u.key,
          name: u.name,
          tagline: u.tagline,
          sector: u.sector,
          stage: u.stage,
          description: u.description,
          focus: parseJsonArray(u.focus).focus,
          attributes: parseJsonArray(u.attributes).attributes,
          visible: u.visible,
          order: u.order + dir,
        }),
      });
      await load();
    } finally {
      setMovingId(null);
    }
  };

  const stageBadge = (s: string) =>
    s === "Operating"
      ? "border-gold/40 bg-yellow-300/10 text-gold-light"
      : s === "Building"
        ? "border-emerald-400/25 bg-emerald-950/40 text-emerald-100/70"
        : "border-dashed border-emerald-400/20 text-emerald-50/50";

  return (
    <div>
      <PageHeader
        icon={<Boxes className="h-6 w-6 text-emerald-300" />}
        title="Portofolio Bisnis"
        desc="Kelola unit holding yang tayang di section Ekosistem & Portofolio halaman Genesis — data kini hidup dari database (fallback statis aktif bila kosong)."
      />

      {msg && (
        <div
          className={`mb-6 rounded-2xl border px-5 py-4 text-sm ${
            msg.ok
              ? "border-emerald-400/25 bg-emerald-950/40 text-emerald-200"
              : "border-red-400/25 bg-red-950/30 text-red-300"
          }`}
        >
          {msg.text}
        </div>
      )}

      {/* Form */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <AdminCard>
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-300/15 to-emerald-400/10 ring-1 ring-gold/30">
              {editingId ? <Pencil className="h-4 w-4 text-gold-light" /> : <Plus className="h-4 w-4 text-gold-light" />}
            </span>
            <h2 className="font-display text-lg font-bold text-white">
              {editingId ? "Edit Unit Bisnis" : "Tambah Unit Bisnis Baru"}
            </h2>
            {editingId && (
              <button
                onClick={resetForm}
                className="ml-auto flex items-center gap-1 rounded-lg border border-emerald-400/20 px-3 py-1.5 text-xs font-semibold text-emerald-100/70 hover:text-white"
              >
                <X className="h-3 w-3" /> Batal
              </button>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <FieldLabel hint="slug unik, huruf kecil — mis. digital-holding">Key Unit</FieldLabel>
              <Input value={key} onChange={(e) => setKey(e.target.value)} placeholder="digital-holding" className={inputCls} />
            </div>
            <div>
              <FieldLabel>Nama Unit</FieldLabel>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="PT Digital Bisnis Manajemen" className={inputCls} />
            </div>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <FieldLabel hint="posisi satu kalimat">Tagline</FieldLabel>
              <Input value={tagline} onChange={(e) => setTagline(e.target.value)} placeholder="Digital holding yang membangun ekosistem" className={inputCls} />
            </div>
            <div>
              <FieldLabel hint="mis. Teknologi, Legal, Komunitas">Sektor</FieldLabel>
              <Input value={sector} onChange={(e) => setSector(e.target.value)} placeholder="Teknologi" className={inputCls} />
            </div>
          </div>

          <div className="mt-5">
            <FieldLabel hint="Operating = berjalan, Building = dibangun, Genesis = masa depan">Tahap Perkembangan</FieldLabel>
            <div className="flex gap-2">
              {STAGES.map((s) => (
                <button
                  key={s}
                  onClick={() => setStage(s)}
                  aria-pressed={stage === s}
                  className={`flex flex-1 items-center justify-center rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                    stage === s
                      ? "border-gold/50 bg-yellow-300/10 text-gold-light"
                      : "border-emerald-400/20 bg-emerald-950/40 text-emerald-50/60 hover:text-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <FieldLabel hint="deskripsi panjang unit">Deskripsi</FieldLabel>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="Mandat, lingkup kerja, dan kontribusi unit bagi grup…"
              className="w-full rounded-xl border border-emerald-400/20 bg-[#0a1613] px-4 py-3 text-sm text-emerald-50 placeholder:text-emerald-50/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
            />
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <FieldLabel hint="satu area fokus per baris">Area Fokus</FieldLabel>
              <textarea
                value={focusText}
                onChange={(e) => setFocusText(e.target.value)}
                rows={4}
                placeholder={"SaaS internal\nKonsultan digital\nAplikasi klien"}
                className="w-full rounded-xl border border-emerald-400/20 bg-[#0a1613] px-4 py-3 text-sm text-emerald-50 placeholder:text-emerald-50/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
              />
            </div>
            <div>
              <FieldLabel hint="satu chip per baris, format: Label = Nilai">Chips Metrik</FieldLabel>
              <textarea
                value={attrsText}
                onChange={(e) => setAttrsText(e.target.value)}
                rows={4}
                placeholder={"Berdiri = 2024\nStatus = Operating"}
                className="w-full rounded-xl border border-emerald-400/20 bg-[#0a1613] px-4 py-3 text-sm text-emerald-50 placeholder:text-emerald-50/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
              />
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button onClick={save} disabled={saving} className={`${btnEmerald} disabled:opacity-50`}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {editingId ? "Simpan Perubahan" : "Tambah Unit"}
            </button>
            <span className="text-xs text-emerald-50/40">Perubahan langsung tayang di /genesis (section Ekosistem & Portofolio).</span>
          </div>
        </AdminCard>
      </motion.div>

      {/* Daftar */}
      <div className="mt-8">
        <h2 className="mb-4 font-display text-lg font-bold text-white">Daftar Unit ({units.length})</h2>
        {loading ? (
          <div className="flex items-center justify-center py-12 text-emerald-50/50">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : units.length === 0 ? (
          <EmptyState
            title="Belum ada unit bisnis"
            desc="Tambahkan unit pertama — halaman Genesis akan jatuh ke katalog statis bila tabel kosong."
          />
        ) : (
          <div className="space-y-3">
            {units.map((u) => (
              <AdminCard key={u.id} className="!p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-white">{u.name}</span>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${stageBadge(u.stage)}`}>{u.stage}</span>
                      <span className="rounded-full bg-emerald-950/60 px-2.5 py-0.5 text-[11px] text-emerald-50/60">{u.sector}</span>
                      {!u.visible && (
                        <span className="flex items-center gap-1 rounded-full border border-red-400/30 bg-red-950/30 px-2.5 py-0.5 text-[11px] text-red-300">
                          <EyeOff className="h-3 w-3" /> Tersembunyi
                        </span>
                      )}
                    </div>
                    <p className="mt-1 truncate text-sm text-emerald-50/60">{u.tagline}</p>
                    <p className="text-[11px] text-emerald-50/35">key: {u.key} · urutan: {u.order}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => move(u, -1)}
                      disabled={movingId === u.id}
                      aria-label={`Naikkan urutan ${u.name}`}
                      className="rounded-lg border border-emerald-400/20 p-2 text-emerald-50/70 hover:text-white disabled:opacity-40"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => move(u, 1)}
                      disabled={movingId === u.id}
                      aria-label={`Turunkan urutan ${u.name}`}
                      className="rounded-lg border border-emerald-400/20 p-2 text-emerald-50/70 hover:text-white disabled:opacity-40"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => startEdit(u)}
                      aria-label={`Edit ${u.name}`}
                      className="rounded-lg border border-emerald-400/20 p-2 text-emerald-50/70 hover:text-gold-light"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => remove(u.id)}
                      disabled={removingId === u.id}
                      aria-label={`Hapus ${u.name}`}
                      className="rounded-lg border border-red-400/25 p-2 text-red-300/80 hover:bg-red-950/40 hover:text-red-200 disabled:opacity-40"
                    >
                      {removingId === u.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </AdminCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
