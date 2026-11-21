import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  // 失敗したテストだけ、操作の録画（trace）を残す。npm run report で1手ずつ見返せる
  use: {
    baseURL: "http://localhost:5173",
    trace: "retain-on-failure",
  },
  // Playwright 同梱の Chromium は macOS 12 非対応なので、PCに入っている Google Chrome を使う。
  // （macOS 13 以上や CI なら channel を消せば同梱版で動く。CI では npx playwright install chrome でも可）
  projects: [{ name: "chrome", use: { ...devices["Desktop Chrome"], channel: "chrome" } }],
  // テスト前に開発サーバーを自動で起動する。既に npm run dev 中ならそれを使う
  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173",
    reuseExistingServer: true,
  },
});
