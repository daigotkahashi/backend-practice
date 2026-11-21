# 18 XSS を防ぐ [C]

## ゴール
- React が**自動で防いでくれる所**と、**防いでくれない所**を区別できる
- 利用者が入力した URL をリンクにする時の危険を知っている

## なぜやるか
XSS（クロスサイトスクリプティング）は、他人が入力した文字列が「プログラム」として動いてしまう脆弱性です。
動くとログイン中の人の権限で何でもでき、Cookie やトークンが盗まれます。
React は `{text}` を自動でエスケープしますが、次の2つは**素通し**です:
- `dangerouslySetInnerHTML`
- `href` に入った `javascript:` で始まる URL

## やること（`CommentView.tsx`）
今のコードは動きますが、2か所に穴があります。見た目を変えずに塞ぐ。
1. `safeUrl(url)` … `http:` `https:` `mailto:` のどれかで始まる URL だけ、そのまま返す。それ以外（`javascript:` など）は `null`
   - 大文字や前後の空白でごまかされないこと（` JavaScript:alert(1)` も弾く）
   - `new URL(...)` で解析して `protocol` を見るのが確実
2. `CommentView` … コメント本文を **HTML として解釈せずに** 表示する。改行は `<br>` の代わりに CSS の `white-space: pre-wrap` で保つ
3. 投稿者のサイト URL が `safeUrl` で `null` なら、リンクにせず名前だけ表示する

## 確認
```bash
npm run check 18
```
