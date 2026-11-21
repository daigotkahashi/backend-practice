## ヒント1
直列は `for (const id of ids) { result.push(await fetcher(id)); }`。
`ids.map(async ...)` や `forEach` の中で await しても、直列には**なりません**（全部同時に始まる）。

## ヒント2
並列は「先に全部始めて、後でまとめて待つ」。`ids.map(fetcher)` で Promise の配列ができた時点で、全部走り出しています。
それを `Promise.all` に渡すと、渡した順番のまま結果が並びます。

## ヒント3
一部失敗を許すなら `Promise.allSettled`。結果は `{ status: "fulfilled", value }` か `{ status: "rejected", reason }` の配列です。
`results.forEach((r, i) => ...)` の `i` で、失敗した id を `ids[i]` から引けます。
