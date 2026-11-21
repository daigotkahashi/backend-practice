import { expect, test } from "@playwright/test";
import { APP_URL, mockUsers } from "./helpers";

// TODO: test.fixme を test に変え、中身を書く。
// 例（1本目だけ書いてある）:
test("見出しが出る", async ({ page }) => {
  await mockUsers(page);
  await page.goto(APP_URL);
  await expect(page.getByRole("heading", { name: "ユーザー名簿" })).toBeVisible();
});

test.fixme("読み込み中を出した後、ユーザー一覧を出す", async () => {});
test.fixme("API が 500 なら、エラーを出す", async () => {});
test.fixme("名前で絞り込める（大文字小文字を区別しない）", async () => {});
test.fixme("当てはまる人がいなければ、そう伝える", async () => {});

void expect;
