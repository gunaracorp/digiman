/**
 * cleanup-test-messages.ts — hapus pesan uji rate-limit dari DB lokal
 * (email uji@test.id dibuat saat E2E Stage 3) agar tak terbawa db:backup.
 * Jalankan: bun run scripts/cleanup-test-messages.ts
 */
import { db } from "../src/lib/db";

async function main() {
  const r = await db.contactMessage.deleteMany({ where: { email: "uji@test.id" } });
  console.log("pesan uji terhapus:", r.count);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
