## ヒント1
`new URL(url)` は、URL として読めない文字列だと例外を投げます。try/catch で null に。
読めたら `.protocol`（`"https:"` のように末尾にコロン付き、小文字）を、許可リストと比べます。
ブラウザと同じく、URL の解析は前後の空白やタブを取り除いた上で行われるので、`" javascript:"` も `"javascript:"` として判定できます。

## ヒント2
本文は `<p style={{ whiteSpace: "pre-wrap" }}>{comment.body}</p>`。
`{ }` で入れた文字列は React がエスケープするので、`<img>` は文字として表示されます。

## ヒント3
```tsx
const href = safeUrl(comment.website);
{href ? <a href={href}>{comment.author}</a> : <span>{comment.author}</span>}
```
「ブロックリスト（javascript: を禁止）」ではなく「許可リスト（http/https/mailto だけ許可）」にするのが鉄則です。禁止する側は、抜け道を全部挙げきれません。
