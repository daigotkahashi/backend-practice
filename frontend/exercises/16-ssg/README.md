# 16 サーバーで HTML を作る（SSG / SSR） [B]

## ゴール
- CSR（ブラウザで組み立てる）と SSG / SSR（サーバーで組み立てる）の違いを、**できあがる HTML** で説明できる
- サーバーからブラウザへデータを渡す時の、XSS の落とし穴を知っている
- 要件から描画方式を選ぶ理由を言える

## なぜやるか
このドリルの playground は CSR です。HTML は `<div id="root"></div>` だけで、中身は JavaScript が作ります。
検索エンジンや SNS のプレビューは、JavaScript を動かさずに HTML を読むことが多く、空っぽに見えます。
Next.js の SSG / SSR は「同じ React の部品を、サーバー側で先に HTML にしておく」仕組みです。
この課題では、Next.js がやっていることの芯を、`react-dom/server` で自分で書きます。

## やること
### パート1: HTML を作る（`build.tsx`）
`buildUserPage(users)` … 完全な HTML 文書の文字列を返す
1. `<!doctype html>` で始まり、`<html lang="ja">`
2. `<title>ユーザー一覧（4人）</title>`（人数は実際の数）
3. `<meta name="description" content="...">` に、先頭3人の名前を `、` でつないだもの
4. `<div id="root">` の中に、`UserPage`（用意済み）を `renderToString` した HTML
5. ブラウザ側で続きを動かすため、データを `<script id="__DATA__" type="application/json">` に JSON で埋め込む
   - **名前に `</script>` が含まれていても、script から抜け出さない**こと（`<` を `<` にする）
6. `<title>` や `content="..."` に入れる文字は、HTML としてエスケープする（`&` `<` `>` `"`）

### パート2: 方式を選ぶ（`choose.ts`）
`chooseRenderMode(page)` … 要件から `"SSG" | "ISR" | "SSR" | "CSR"` を返す。判断のルールは `choose.ts` のコメントに。

## 確認
```bash
npm run check 16
```

## 終わったら
`npm run dev` で playground を開き、右クリック →「ページのソースを表示」。`<div id="root"></div>` が空なのを確かめる。これが CSR。
