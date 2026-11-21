import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  testMatch: ["exercises/**/*.spec.ts", "tmp-check/**/*.spec.ts"],
  reporter: [["list"]],
  use: { baseURL: "http://localhost:5173", trace: "retain-on-failure" },
  // Playwright 同梱の Chromium は macOS 12 非対応なので、PCの Google Chrome を使う。
  // macOS 13 以上や CI なら channel を消せば同梱版で動く。
  projects: [{ name: "chrome", use: { ...devices["Desktop Chrome"], channel: "chrome" } }],
  webServer: { command: "npm run dev", url: "http://localhost:5173", reuseExistingServer: true },
});
