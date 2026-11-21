# React 実践ドリル（Vite + React + TypeScript + Playwright）

`frontend/index.html` の技能マップは「ブラウザで押して分かる」読み物です。
このフォルダはその続きで、**本物の React プロジェクトを手元で動かし、壊し、テストで確かめる**ための練習台です。

## 起動

```bash
cd frontend/react-practice
npm install    # 初回だけ
npm run dev    # http://localhost:5173
```

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発サーバー。保存すると即反映 |
| `npm run typecheck` | 型チェックだけ |
| `npm run test:e2e` | Playwright のテストを実行 |
| `npm run test:e2e:ui` | テストを1手ずつ見ながら実行（初めてはこれがおすすめ） |
| `REAL_API=1 npm run test:e2e` | 本物の JSONPlaceholder にも繋ぐテストを含めて実行 |

> **環境について**
> - Node 22 以上が必要（Vite 8 の要件）。`.nvmrc` に記載。この PC は nodebrew で v22 を使用中
> - macOS 12 では Node 24 以降の公式バイナリが動かないため、22 LTS が上限
> - Playwright 同梱の Chromium も macOS 12 非対応のため、`playwright.config.ts` で PC の Google Chrome（`channel: "chrome"`）を使っている。
>   Chrome が入っていれば `npx playwright install` は不要

## ファイルの読み順

| 順 | ファイル | 見るところ |
|---|---|---|
| 1 | [src/types/user.ts](src/types/user.ts) | APIのJSONから型を書く。`unknown` で受けて `isUser` で確かめる理由。状態をユニオン型にする理由 |
| 2 | [src/api/users.ts](src/api/users.ts) | `fetch` は 500 でも失敗しない。`res.ok` を見る。`catch` の値は `unknown` |
| 3 | [src/step1/UserList.tsx](src/step1/UserList.tsx) | STEP1。`useEffect` + `async` + `AbortController`。全部入りの1ファイル |
| 4 | [src/step2/useUsers.ts](src/step2/useUsers.ts) | STEP2。取得ロジックをカスタムフックへ |
| 5 | [src/step2/UserListView.tsx](src/step2/UserListView.tsx) | 見た目だけの部品と `memo` |
| 6 | [src/step2/UserListContainer.tsx](src/step2/UserListContainer.tsx) | `useMemo` / `useCallback` を「どこに、なぜ」 |
| 7 | [e2e/users.spec.ts](e2e/users.spec.ts) | STEP3。通信を横取りして、ローディング→表示、エラー、再描画回数をテスト |

STEP4（CSR / SSR / SSG の比較）は既存の [第7章](../ch07-render-modes.html) にあります。

## 手を動かす課題

読むだけでは身につかないので、各STEPで**壊してから直す**。答えは書いていません。

**STEP1**
1. `users.ts` の `if (!res.ok)` を消し、`npm run test:e2e` を実行。どのテストが、なぜ落ちるか言葉にする
2. `UserList.tsx` の `return () => controller.abort()` を消す。DevTools の Network で何が変わるか
3. `UsersState` に `{ status: "empty" }` を足す。型エラーが出る場所 = 直さないといけない場所、を体験する
4. `isUser` を使わず `as User[]` に書き換え、3本目のテストがどうなるか見る

**STEP2**
1. 画面で「一覧と無関係な更新」を押し、カードの描画回数が増えないことを確認。チェックを外すと増える
2. `useMemo` を外して普通の `filter` にする。チェックは入れたままでも、カードの描画回数が増えるのはなぜか
3. 逆に `UserCard` から `memo` を外す。`useCallback` だけ残しても意味がないことを確認
4. React DevTools（ブラウザ拡張）の Profiler で、同じ操作を記録して見比べる

**STEP3**
1. `npm run test:e2e:ui` で1本目のテストを1手ずつ再生する
2. `mockUsers` の `delayMs` を `0` にすると1本目が落ちることがある。理由を説明する
3. 自分で1本足す:「カードをクリックすると `aria-pressed="true"` になり、もう一度押すと外れる」

## Gemini の元プロンプトから変えた点

| 元の指示 | 変えたこと | 理由 |
|---|---|---|
| 型を正確に定義 | `unknown` → 実行時チェック → 型、の順にした | 型はコンパイル時だけのもの。`as User[]` はサーバーが違う形を返しても通ってしまう |
| async/await と try/catch | `res.ok` の確認と `AbortController` を足した | この2つの抜けが、実務の非同期バグの大半 |
| Container / Presentational | カスタムフック版を主にし、Container は薄く残した | フック以降はロジックをフックに出すのが主流。提唱者本人も強制しないよう追記している |
| memo / useCallback / useMemo を「意図的に使う」 | 効いている/効いていないを画面とテストで比べられるようにした | 理由なく全部に付けるのは逆効果。React Compiler で手書きは減る方向 |
| Playwright で本物のAPIを確認 | `page.route` でモックし、本物は任意実行に | 外部APIだとテストが不安定で、ローディングもエラーも再現できない |
