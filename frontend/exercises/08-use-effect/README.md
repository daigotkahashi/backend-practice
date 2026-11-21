# 08 useEffect でデータ取得 [S]

## ゴール
- `useEffect` の中で非同期処理を書ける（`useEffect` に渡す関数自体は async にできない理由も）
- ローディング・失敗・0件・成功の4つを、取りこぼさずに描き分けられる
- 片付け関数で通信を止められる（`AbortController`）

## なぜやるか
React で一番最初につまずく所で、一番バグが出る所です。特に「片付け」を書かないと、
画面を離れた後に届いた結果で別の画面が上書きされます。開発中の StrictMode が effect を2回動かすのは、この書き忘れを見つけるためです。

## やること（`UserList.tsx`）
`shared/api.ts` の `getUsers(signal)` と `errorMessage(error)` を使ってよい。

| 状態 | 表示 |
|---|---|
| 取得中 | `<p role="status">読み込み中…</p>` |
| 失敗 | `<p role="alert">` に `errorMessage(error)` の文章 |
| 0件 | `<p>ユーザーがいません</p>` |
| 成功 | `<ul aria-label="ユーザー一覧">` に1人1つの `<li>`。名前とメールアドレスを表示 |

- コンポーネントが消えたら（アンマウント）、通信を中断する
- 中断によるエラーは画面に出さない

## 確認
```bash
npm run check 08
npm run dev   # ブラウザで http://localhost:5173/#08 を開くと、本物の API で動きを見られる
```
