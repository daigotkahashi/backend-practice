## ヒント1
`const res = await fetch(url, init);` の次に `res.ok`（200〜299 なら true）を確かめます。
`res.status` に数字が入っています。

## ヒント2
`res.json()` は、本文が JSON でないと SyntaxError で失敗します。
`try { return await res.json(); } catch { throw new Error(...) }` で包みます。
`return await` の `await` を省くと、失敗が try の外で起きて catch できない点に注意。

## ヒント3
toUserMessage は上から順に判定します。
```ts
if (error instanceof HttpError) { /* status で分岐 */ }
if (error instanceof Error && error.name === "AbortError") return null;
if (error instanceof Error) return error.message;
return "不明なエラーが発生しました";
```
DOMException は Error を継承しているので、`instanceof Error` で拾えます。
