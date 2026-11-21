import type { Page } from "@playwright/test";
import { sampleUsers, USERS_URL } from "../../shared/users";

/** テストで開く URL。採点時は壊した版の URL に差し替わる */
export const APP_URL = process.env.E2E_APP_PATH ?? "/exercises/15-playwright/app/";

/**
 * ブラウザから USERS_URL への通信を横取りして、決まった応答を返す。
 * page.goto より前に呼ぶこと。
 */
export async function mockUsers(
  page: Page,
  { status = 200, body = sampleUsers as unknown, delayMs = 0 }: { status?: number; body?: unknown; delayMs?: number } = {},
) {
  await page.route(USERS_URL, async (route) => {
    if (delayMs > 0) await new Promise((r) => setTimeout(r, delayMs));
    await route.fulfill({ status, json: body }).catch(() => {
      // 応答前にページが通信を中断した場合。無視してよい
    });
  });
}

export { sampleUsers };
