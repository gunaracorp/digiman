import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

/**
 * Vitest — unit test gerbang mutlak (Genesis Stage 5 Lanjutan).
 * Target: modul murni berisiko regresi tinggi (SEO deterministik, rate limit,
 * kalkulator proposal, katalog harga). Tidak menyentuh DB/network → cepat.
 */
export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
