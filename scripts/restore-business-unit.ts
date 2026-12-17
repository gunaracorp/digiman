/**
 * restore-business-unit.ts — pulihkan 1 unit dari katalog statis holding.ts
 * (dipakai untuk mengembalikan data uji CRUD ke nilai kanonik).
 * Jalankan: bunx tsx scripts/restore-business-unit.ts <key>
 */
import { createPrismaClient } from "./db";
import { BUSINESS_UNITS } from "../src/content/holding";

async function main() {
  const key = process.argv[2];
  if (!key) throw new Error("Usage: tsx restore-business-unit.ts <key>");
  const unit = BUSINESS_UNITS.find((u) => u.key === key);
  if (!unit) throw new Error(`Key "${key}" tidak ada di holding.ts`);

  const db = createPrismaClient();
  await db.businessUnit.update({
    where: { key },
    data: {
      name: unit.name,
      tagline: unit.tagline,
      sector: unit.sector,
      stage: unit.stage,
      description: unit.description,
      focus: JSON.stringify(unit.focus),
      attributes: JSON.stringify(unit.attributes),
    },
  });
  console.log(`✓ Unit "${key}" dipulihkan dari katalog statis.`);
  await db.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
