# 12 見た目の部品を切り出す [A]

## ゴール
- 「データを取る部品」と「props だけで描く部品」を分けられる
- 見た目の部品を、API なしで（props を渡すだけで）テストできる

## なぜやるか
`UserPage.tsx` は、取得・選択状態・カードの見た目が1ファイルに混ざっています。
このままだと、同じカードを別の画面（検索結果・お気に入り）で使えず、見た目だけ確かめたい時も API の準備が要ります。
見た目の部品を切り出すと、Storybook に並べる・デザイナーと話す・別データで使い回す、ができるようになります。

> Gemini の元プロンプトにあった Container / Presentational パターンの考え方です。
> ただし今は「ロジック＝カスタムフック」に出すのが主流なので、取得部分は課題09の `useFetch` のように切り出すのが自然です。

## やること
1. `UserCard.tsx` … 1人分のカード。props: `user`, `selected`, `onSelect(id)`
   - `<li>` の中に `<button aria-pressed={selected}>`。押したら `onSelect(user.id)`
   - 名前・メールアドレス・会社名を表示
2. `UserGrid.tsx` … カードの一覧。props: `users`, `selectedId`, `onSelect`, `emptyText`（省略時 `ユーザーがいません`）
   - `<ul aria-label="ユーザー一覧">` に UserCard を並べる。0件なら `<p>{emptyText}</p>`
3. `UserPage.tsx` を書き換えて、上の2つを使う（動きは今と同じまま）

**ルール:** `UserCard.tsx` と `UserGrid.tsx` では `fetch` / `useEffect` / `useState` を使わない（テストがソースを確かめます）。

## 確認
```bash
npm run check 12
npm run dev   # http://localhost:5173/#12
```
