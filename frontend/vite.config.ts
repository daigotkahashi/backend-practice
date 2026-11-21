/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  test: {
    // React の課題は各テストファイル先頭の `// @vitest-environment jsdom` で切り替える
    environment: "node",
    setupFiles: ["./vitest.setup.ts"],
    include: ["exercises/**/*.test.{ts,tsx}", "tmp-check/**/*.test.{ts,tsx}"],
    restoreMocks: true,
    unstubGlobals: true,
  },
});
