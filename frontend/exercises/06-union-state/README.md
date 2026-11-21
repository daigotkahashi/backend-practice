# 06 状態をユニオン型にする [S]

## ゴール
- 「ありえない状態」を型で作れなくする
- `switch` で全部の場合を扱ったことを、コンパイラに確かめさせる（網羅チェック）
- reducer（状態 + 出来事 → 次の状態）を書ける

## なぜやるか
```ts
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState<string | null>(null);
const [data, setData] = useState<User[] | null>(null);
```
この書き方だと「ローディング中なのにエラーもある」が作れてしまい、画面に両方出るバグになります。
状態を1つのユニオン型にすると、ありえない組み合わせは**型エラー**になります。

## やること（`task.ts`）
1. `FetchState<T>` 型を定義する。次の4つのどれか:
   - `{ status: "idle" }` まだ何もしていない
   - `{ status: "loading" }`
   - `{ status: "success"; data: T }`
   - `{ status: "error"; error: string }`
2. `fetchReducer(state, action)` … 出来事に応じて次の状態を返す
   - `start` → loading / `success` → success（data を持つ） / `failure` → error / `reset` → idle
   - **loading 中でない時に届いた `success` / `failure` は無視**（古いリクエストの結果。state をそのまま返す）
3. `label(state)` … 画面に出す短い文章
   - idle → `未取得`、loading → `読み込み中…`、success → `${data.length}件`、error → `エラー: ${error}`
   - `switch` で書き、`default` で `assertNever(state)` を呼ぶ（4つ目を足し忘れたらコンパイルエラーになる仕組み）

`types.check.ts` に「通るべき代入」と「エラーになるべき代入（`@ts-expect-error`）」が並んでいます。
型が正しければ `tsc` が通ります。

## 確認
```bash
npm run check 06
```
