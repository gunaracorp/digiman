import { OgCard, renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getSiteData } from "@/lib/site-data";
import { getServiceContent } from "@/lib/services";
import { CATEGORY_LABEL } from "@/lib/pages";

/**
 * OG image OTOMATIS per halaman layanan — dirender dinamis dari data layanan
 * (DB Panel Admin + konten editorial). Satu file = 29+ gambar unik.
 */
export const alt = "Layanan DIGIMAN.ID";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Resolusi data dipisah dari konstruksi JSX: JSX tidak dibangun di dalam
  // try/catch (aturan react-hooks/error-boundaries) karena error saat render
  // komponen memang tidak tertangkap try/catch — blok di bawah murni pengambilan
  // data; kartu disusun SETELAH blok try selesai.
  type ServiceRow = Awaited<ReturnType<typeof getSiteData>>["services"][number];
  let service: ServiceRow | null = null;
  let categoryLabel = "";
  let heroSub = "";
  try {
    const data = await getSiteData();
    service = data.services.find((s) => s.slug === slug) ?? null;
    if (service) {
      const content = getServiceContent(slug);
      categoryLabel = CATEGORY_LABEL[service.category] ?? service.category;
      heroSub = content?.heroSub ?? service.desc;
    }
  } catch {
    // DB bermasalah → kartu generik di bawah tetap terbit
  }

  const card = service ? (
    <OgCard
      kicker={categoryLabel}
      chip={service.price}
      title={service.title}
      sub={heroSub}
      titleMax={85}
      footerLeft={service.price}
    />
  ) : (
    <OgCard
      kicker="Layanan"
      chip="DIGIMAN.ID"
      title="Layanan Legalitas & Digitalisasi Bisnis"
      sub="Konsultasi gratis — balasan kurang dari 1×24 jam."
    />
  );

  return renderOg(card);
}
