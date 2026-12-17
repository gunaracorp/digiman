"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Loader2,
  Save,
  X,
  Plus,
  Pencil,
  Trash2,
  Star,
  StarOff,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { PageHeader, AdminCard, FieldLabel, inputCls, btnEmerald, EmptyState } from "@/components/admin/admin-ui";

interface Insight {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  publishedAt: string;
  featured: boolean;
}

export default function InsightPage() {
  const [items, setItems] = useState<Insight[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slug, setSlug] = useState("");
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState("Arsitektur");
  const [readMinutes, setReadMinutes] = useState("6");
  const [publishedAt, setPublishedAt] = useState("");
  const [featured, setFeatured] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const load = async () => {
    try {
      const res = await fetch("/api/admin/insights", { cache: "no-store" });
      const data = await res.json();
      setItems(data.insights ?? []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setSlug("");
    setTitle("");
    setExcerpt("");
    setCategory("Arsitektur");
    setReadMinutes("6");
    setPublishedAt("");
    setFeatured(false);
    setMsg(null);
  };

  const startEdit = (i: Insight) => {
    setEditingId(i.id);
    setSlug(i.slug);
    setTitle(i.title);
    setExcerpt(i.excerpt);
    setCategory(i.category);
    setReadMinutes(String(i.readMinutes));
    setPublishedAt(new Date(i.publishedAt).toISOString().slice(0, 10));
    setFeatured(i.featured);
    setMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const save = async () => {
    if (!slug.trim() || !title.trim() || !excerpt.trim()) {
      setMsg({ ok: false, text: "Slug, judul, dan ringkasan wajib diisi." });
      return;
    }
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId,
          slug: slug.trim(),
          title: title.trim(),
          excerpt: excerpt.trim(),
          category: category.trim() || "Arsitektur",
          readMinutes: Number(readMinutes) || 5,
          publishedAt: publishedAt ? new Date(publishedAt).toISOString() : undefined,
          featured,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal menyimpan.");
      setMsg({
        ok: true,
        text: editingId ? "Insight diperbarui — tayang di section Insights Genesis." : "Insight ditambahkan — tayang di section Insights Genesis.",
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
      const res = await fetch(`/api/admin/insights/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Gagal menghapus.");
      await load();
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : "Gagal menghapus." });
    } finally {
      setRemovingId(null);
    }
  };

  const toggleFeatured = async (i: Insight) => {
    try {
      await fetch("/api/admin/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: i.id,
          slug: i.slug,
          title: i.title,
          excerpt: i.excerpt,
          category: i.category,
          readMinutes: i.readMinutes,
          publishedAt: new Date(i.publishedAt).toISOString(),
          featured: !i.featured,
        }),
      });
      await load();
    } catch {
      /* biarkan daftar tetap seperti sebelumnya bila gagal */
    }
  };

  return (
    <div>
      <PageHeader
        icon={<Sparkles className="h-6 w-6 text-emerald-300" />}
        title="Insight Genesis"
        desc="Editorial pendek section Insights di halaman Genesis — kini dikelola dari database (fallback statis aktif bila kosong)."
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
              {editingId ? "Edit Insight" : "Tambah Insight Baru"}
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
              <FieldLabel hint="slug unik, huruf kecil dengan tanda hubung">Slug</FieldLabel>
              <Input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="holding-digital-butuh-arsitektur" className={inputCls} />
            </div>
            <div>
              <FieldLabel>Judul</FieldLabel>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Mengapa holding digital butuh arsitektur" className={inputCls} />
            </div>
          </div>

          <div className="mt-5">
            <FieldLabel hint="1–3 kalimat teaser">Ringkasan</FieldLabel>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={3}
              placeholder="Website adalah permukaannya. Arsitektur adalah sistemnya…"
              className="w-full rounded-xl border border-emerald-400/20 bg-[#0a1613] px-4 py-3 text-sm text-emerald-50 placeholder:text-emerald-50/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
            />
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <div>
              <FieldLabel hint="mis. Arsitektur, Governance, Ekosistem">Kategori</FieldLabel>
              <Input value={category} onChange={(e) => setCategory(e.target.value)} className={inputCls} />
            </div>
            <div>
              <FieldLabel hint="estimasi waktu baca (menit)">Durasi Baca</FieldLabel>
              <Input type="number" min={1} max={60} value={readMinutes} onChange={(e) => setReadMinutes(e.target.value)} className={inputCls} />
            </div>
            <div>
              <FieldLabel hint="kosong = hari ini">Tanggal Terbit</FieldLabel>
              <Input type="date" value={publishedAt} onChange={(e) => setPublishedAt(e.target.value)} className={inputCls} />
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button onClick={save} disabled={saving} className={`${btnEmerald} disabled:opacity-50`}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {editingId ? "Simpan Perubahan" : "Tambah Insight"}
            </button>
            <button
              onClick={() => setFeatured((f) => !f)}
              aria-pressed={featured}
              className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                featured
                  ? "border-gold/50 bg-yellow-300/10 text-gold-light"
                  : "border-emerald-400/20 bg-emerald-950/40 text-emerald-50/60 hover:text-white"
              }`}
            >
              {featured ? <Star className="h-4 w-4" /> : <StarOff className="h-4 w-4" />}
              {featured ? "Featured" : "Bukan Featured"}
            </button>
          </div>
        </AdminCard>
      </motion.div>

      {/* Daftar */}
      <div className="mt-8">
        <h2 className="mb-4 font-display text-lg font-bold text-white">Daftar Insight ({items.length})</h2>
        {loading ? (
          <div className="flex items-center justify-center py-12 text-emerald-50/50">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            title="Belum ada insight"
            desc="Tambahkan insight pertama — section Genesis akan jatuh ke katalog statis bila tabel kosong."
          />
        ) : (
          <div className="space-y-3">
            {items.map((i) => (
              <AdminCard key={i.id} className="!p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-white">{i.title}</span>
                      <span className="rounded-full bg-emerald-950/60 px-2.5 py-0.5 text-[11px] text-emerald-50/60">{i.category}</span>
                      {i.featured && (
                        <span className="flex items-center gap-1 rounded-full border border-gold/40 bg-yellow-300/10 px-2.5 py-0.5 text-[11px] text-gold-light">
                          <Star className="h-3 w-3" /> Featured
                        </span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-emerald-50/60">{i.excerpt}</p>
                    <p className="text-[11px] text-emerald-50/35">
                      {i.slug} · {i.readMinutes} mnt · {new Date(i.publishedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => toggleFeatured(i)}
                      aria-label={`Ubah featured ${i.title}`}
                      className="rounded-lg border border-emerald-400/20 p-2 text-emerald-50/70 hover:text-gold-light"
                    >
                      {i.featured ? <Star className="h-4 w-4" /> : <StarOff className="h-4 w-4" />}
                    </button>
                    <button
                      onClick={() => startEdit(i)}
                      aria-label={`Edit ${i.title}`}
                      className="rounded-lg border border-emerald-400/20 p-2 text-emerald-50/70 hover:text-gold-light"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => remove(i.id)}
                      disabled={removingId === i.id}
                      aria-label={`Hapus ${i.title}`}
                      className="rounded-lg border border-red-400/25 p-2 text-red-300/80 hover:bg-red-950/40 hover:text-red-200 disabled:opacity-40"
                    >
                      {removingId === i.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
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
