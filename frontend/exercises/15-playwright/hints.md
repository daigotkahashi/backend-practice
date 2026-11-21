## ヒント1
読み込み中を確実に捕まえるには、応答を遅らせます: `await mockUsers(page, { delayMs: 500 })`。
遅らせないと、表示が一瞬で消えてテストが不安定になります。
```ts
await expect(page.getByRole("status")).toHaveText("読み込み中…");
await expect(page.getByRole("list", { name: "ユーザー一覧" }).getByRole("listitem")).toHaveCount(4);
```
`expect(...)` は条件を満たすまで自動で待ちます（既定5秒）。`waitForTimeout` は使わない。

## ヒント2
エラーは `mockUsers(page, { status: 500, body: { message: "boom" } })`。
入力は `await page.getByLabel("名前で検索").fill("...")`。

## ヒント3
見逃しやすい壊れ方:
- 大文字小文字 → `"LEANNE"` のように**大文字で**入れて、Leanne が残るか
- 0件 → `"zzz"` を入れて文言が出るか
- 読み込み中 → 一覧が出た後だけ見ていると、読み込み中が無くても通ってしまう
