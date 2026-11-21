import { expect, test } from "@playwright/test";
import { APP_URL, mockUsers } from "./helpers";

test("見出しが出る", async ({ page }) => {
  await mockUsers(page);
  await page.goto(APP_URL);
  await expect(page.getByRole("heading", { name: "ユーザー名簿" })).toBeVisible();
});

test("読み込み中を出した後、ユーザー一覧を出す", async ({ page }) => {
  await mockUsers(page, { delayMs: 500 });
  await page.goto(APP_URL);
  await expect(page.getByRole("status")).toHaveText("読み込み中…");
  await expect(page.getByRole("list", { name: "ユーザー一覧" }).getByRole("listitem")).toHaveCount(4);
  await expect(page.getByRole("status")).toHaveCount(0);
});

test("API が 500 なら、エラーを出す", async ({ page }) => {
  await mockUsers(page, { status: 500, body: { message: "boom" } });
  await page.goto(APP_URL);
  await expect(page.getByRole("alert")).toHaveText("取得に失敗しました（HTTP 500）");
  await expect(page.getByRole("list")).toHaveCount(0);
});

test("名前で絞り込める（大文字小文字を区別しない）", async ({ page }) => {
  await mockUsers(page);
  await page.goto(APP_URL);
  await page.getByLabel("名前で検索").fill("LEANNE");
  const items = page.getByRole("list", { name: "ユーザー一覧" }).getByRole("listitem");
  await expect(items).toHaveCount(1);
  await expect(items.first()).toContainText("Leanne Graham");
});

test("当てはまる人がいなければ、そう伝える", async ({ page }) => {
  await mockUsers(page);
  await page.goto(APP_URL);
  await page.getByLabel("名前で検索").fill("zzz");
  await expect(page.getByText("該当するユーザーはいません")).toBeVisible();
});
