## ヒント1（順番当て）
1. まず同期の処理が全部終わるまで動く（Promise の executor も同期）
2. 次にマイクロタスク（`.then`、`await` の続き、`queueMicrotask`）を、空になるまで全部
3. 次にタスク（`setTimeout`）を**1つ**。その後またマイクロタスクを全部。これを繰り返す
async 関数は、最初の `await` までは同期で動きます。

## ヒント2（クロージャ）
```ts
export function createCounter(start = 0) {
  let count = start; // 外からは見えない
  return { increment: () => { count++; }, ... };
}
```
once は「呼んだか」と「結果」を、外側の `let` に覚えておきます。

## ヒント3（dedupe）
```ts
const pending = new Map<string, Promise<R>>();
return (key) => {
  const existing = pending.get(key);
  if (existing) return existing;
  const p = fn(key).finally(() => pending.delete(key));
  pending.set(key, p);
  return p;
};
```
TanStack Query や SWR が、同じキーのリクエストをまとめるのはこの仕組みです。
