# 01 Promise と待ち時間 [S]

## ゴール
- `new Promise` を自分で書ける。`resolve` / `reject` がいつ呼ばれるかを説明できる
- 「タイマーを止め忘れる」バグに気づける

## なぜやるか
API の待ち、アニメーションの待ち、タイムアウト。React の非同期は全部 Promise の上に乗っています。
`await` は使えても、Promise を**自分で作る**側に回ると途端に書けなくなる人が多いので、まずここから。

## やること（`task.ts`）
1. `sleep(ms)` … `ms` ミリ秒後に完了する Promise を返す
2. `withTimeout(promise, ms)` … 渡された Promise が
   - `ms` 以内に成功 → その値で成功
   - `ms` 以内に失敗 → そのエラーで失敗
   - `ms` を過ぎた → `TimeoutError` で失敗
   - 先に決着したら、**残ったタイマーを止める**（テストで確認されます）

## 確認
```bash
npm run check 01
```

## 終わったら考える
- `withTimeout` でタイムアウトしても、元の通信自体は止まっていない。止めるには何が要る？（→ 課題04）
