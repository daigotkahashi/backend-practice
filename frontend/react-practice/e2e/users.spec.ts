import { test, expect, type Page } from "@playwright/test";
import { USERS_URL } from "../src/api/users";

// ---------------------------------------------------------------------------
// なぜ本物の JSONPlaceholder を叩かないのか
//  1. 外部サービスが遅い・落ちている日にテストが赤くなる（自分のコードは正しいのに）
//  2. 応答が速すぎると「ローディングが表示された」瞬間を捕まえられない
//  3. エラー時の画面は、本物のAPIでは再現できない
// page.route でブラウザの通信を横取りし、返す中身と速さをテスト側で決める。
// ---------------------------------------------------------------------------

const fakeUsers = [
  {
    id: 1, name: "Leanne Graham", username: "Bret", email: "leanne@example.com",
    address: { street: "", suite: "", city: "", zipcode: "", geo: { lat: "0", lng: "0" } },
    phone: "", website: "", company: { name: "Romaguera-Crona", catchPhrase: "", bs: "" },
  },
  {
    id: 2, name: "Ervin Howell", username: "Antonette", email: "ervin@example.com",
    address: { street: "", suite: "", city: "", zipcode: "", geo: { lat: "0", lng: "0" } },
    phone: "", website: "", company: { name: "Deckow-Crist", catchPhrase: "", bs: "" },
  },
];

async function mockUsers(page: Page, opts: { status?: number; body?: unknown; delayMs?: number } = {}) {
  const { status = 200, body = fakeUsers, delayMs = 500 } = opts;
  // StrictMode で2回リクエストが飛ぶので、route は毎回応答する（once にしない）
  await page.route(USERS_URL, async (route) => {
    await new Promise((r) => setTimeout(r, delayMs));
    await route.fulfill({ status, json: body }).catch(() => {
      // 1回目のリクエストは StrictMode の片付けで abort 済み。応答先がないので無視
    });
  });
}

test.describe("STEP1 ユーザー一覧", () => {
  test("ローディングが表示された後、ユーザー名が描画される", async ({ page }) => {
    await mockUsers(page);
    await page.goto("/#step1");

    // getByRole: CSSクラスではなく「利用者に見える役割」で探す。デザイン変更でテストが壊れにくい
    await expect(page.getByRole("status")).toHaveText("読み込み中…");

    // expect(...).toBeVisible() は、条件を満たすまで自動で待つ（既定5秒）。sleep を書かない
    await expect(page.getByText("Leanne Graham")).toBeVisible();
    await expect(page.getByText("Ervin Howell")).toBeVisible();
    await expect(page.getByRole("status")).toHaveCount(0); // ローディングは消えている
  });

  test("サーバーが500を返したら、エラーを表示する", async ({ page }) => {
    await mockUsers(page, { status: 500, body: { message: "boom" } });
    await page.goto("/#step1");
    await expect(page.getByRole("alert")).toContainText("HTTP 500");
  });

  test("想定外の形のJSONが来たら、壊れずにエラーを表示する", async ({ page }) => {
    await mockUsers(page, { body: [{ id: "1", nickname: "型が違う" }] });
    await page.goto("/#step1");
    await expect(page.getByRole("alert")).toHaveText("サーバーの応答が想定した形ではありません");
  });
});

test.describe("STEP2 再描画の最適化", () => {
  test("無関係な更新ではカードは再描画されない。useCallback を外すと再描画される", async ({ page }) => {
    await mockUsers(page, { delayMs: 0 });
    await page.goto("/#step2");

    const badge = page.getByTestId("renders-card-1");
    await expect(badge).toHaveText("描画 1回");

    const unrelated = page.getByRole("button", { name: /一覧と無関係な更新/ });
    await unrelated.click();
    await unrelated.click();
    await expect(unrelated).toHaveText("一覧と無関係な更新（2）");
    await expect(badge).toHaveText("描画 1回"); // memo が効いている

    await page.getByLabel("onSelect を useCallback で渡す").uncheck();
    await unrelated.click();
    await expect(badge).not.toHaveText("描画 1回"); // 関数が毎回別物になり、memo が壊れた
  });

  test("絞り込みで一覧が減る", async ({ page }) => {
    await mockUsers(page, { delayMs: 0 });
    await page.goto("/#step2");
    await page.getByLabel("名前で絞り込み").fill("ervin");
    await expect(page.getByRole("listitem")).toHaveCount(1);
    await expect(page.getByText("Ervin Howell")).toBeVisible();
  });
});

// 本物のAPIで動くかを確かめる煙テスト。外部依存なので普段は実行しない。
// 実行: REAL_API=1 npm run test:e2e
test("本物の JSONPlaceholder から10人取れる", async ({ page }) => {
  test.skip(!process.env.REAL_API, "REAL_API=1 のときだけ実行");
  await page.goto("/#step1");
  await expect(page.getByRole("listitem")).toHaveCount(10);
});
