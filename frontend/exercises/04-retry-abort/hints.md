## ヒント1
abortableSleep: `new Promise` の中で setTimeout を仕掛け、さらに
`signal.addEventListener("abort", () => { ... }, { once: true })` で中断を待ちます。
中断済みかどうかは `signal.aborted`、理由は `signal.reason` です。

## ヒント2
retry の骨組み:
```ts
for (let attempt = 1; attempt <= times; attempt++) {
  signal?.throwIfAborted();          // 中断済みなら reason を投げる
  try {
    return await fn(attempt);
  } catch (error) {
    // やり直さない条件なら throw error
    // 最後の回なら throw error
    // それ以外は待つ
  }
}
```

## ヒント3
400番台の判定は `error instanceof HttpError && error.status >= 400 && error.status < 500`。
待つのは `await abortableSleep(delayMs, signal)`。中断されるとここで reason が投げられ、そのまま retry 全体が失敗します。
TypeScript は「for を抜けた後」に何も返さないことを気にするので、最後に `throw new Error("unreachable")` などを置きます。
