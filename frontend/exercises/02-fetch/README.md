# 02 fetch の失敗を正しく扱う [S]

## ゴール
- `fetch` が**失敗扱いにしない**ケース（404・500）を知っている
- `catch` に来る値が `unknown` である理由を説明できる
- エラーを「利用者に見せる文章」に変換する場所を、通信処理と分けられる

## なぜやるか
`fetch` は、サーバーが 500 を返しても **reject しません**（reject するのはネットワーク断など）。
`res.ok` を見ずに `res.json()` すると、エラー画面のJSONを「成功」として描画してしまいます。
現場の非同期バグで一番多いのがこれです。

## やること（`task.ts`）
1. `fetchJson(url, init?)`
   - `fetch` して、ステータスが 200 番台でなければ `HttpError`（`shared/http.ts`）を投げる。message は `HTTP 404` の形
   - 本文を JSON として読んで返す。戻り値の型は `unknown`（中身を確かめるのは課題05）
   - 本文が JSON として読めなければ `Error("JSONとして読めない応答です")` を投げる
   - `init`（`signal` など）はそのまま `fetch` に渡す
2. `toUserMessage(error: unknown)` … 画面に出す文章に変換する
   | 受け取ったもの | 返す文章 |
   |---|---|
   | `HttpError` で 404 | `見つかりませんでした` |
   | `HttpError` で 500 以上 | `サーバーで問題が起きました（HTTP 503）` ※数字は実際の値 |
   | それ以外の `HttpError` | `リクエストに失敗しました（HTTP 400）` |
   | 名前が `AbortError` のエラー | `null`（中断は利用者に見せない） |
   | その他の `Error` | その `message` |
   | `Error` ですらないもの | `不明なエラーが発生しました` |

## 確認
```bash
npm run check 02
```
