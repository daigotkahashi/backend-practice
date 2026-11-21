# フロントエンド・ドリル

React / TypeScript の「ロジック側」を、**自分で書いて、テストで採点する**課題集です。
答えを読む教材ではありません。各課題には書きかけのファイルと、最初は落ちるテストが入っています。テストを全部通したら合格です。

## 始め方

```bash
cd frontend
npm install        # 初回だけ。Node 22 以上（.nvmrc）
npm run status     # 進み具合と、次にやる課題
```

## 1課題の進め方

1. `exercises/01-promise/README.md` を読む（ブラウザで読むなら `npm run dev` → http://localhost:5173）
2. README の「やること」に書かれたファイルの `TODO` を埋める
3. `npm run check 01` で採点。落ちたテストの名前とメッセージを読んで直す
4. 詰まったら `npm run hint 01`。呼ぶたびに1段ずつ具体的になる（最後は答えに近い）
5. 合格したら、README の「終わったら考える」があれば考える。模範解答 `solutions/01-promise/` と見比べる

| コマンド | 内容 |
|---|---|
| `npm run status` | 全課題の進み具合。次にやる課題を表示 |
| `npm run check 03` | 課題03を採点（テスト + 型チェック） |
| `npm run hint 03` | 課題03のヒントを1段ずつ。`npm run hint 03 reset` で最初から |
| `npm run dev` | 課題の README と、React の課題の動作プレビューをブラウザで見る |

## 課題一覧

| # | 課題 | 書くもの | 内容 |
|---|---|---|---|
| **S** | **非同期** | | |
| 01 | Promise と待ち時間 | `task.ts` | `new Promise` を自作。タイマーの片付け |
| 02 | fetch の失敗を正しく扱う | `task.ts` | `res.ok`、`HttpError`、`catch` の `unknown` |
| 03 | 直列・並列・一部失敗 | `task.ts` | `for await` / `Promise.all` / `allSettled` |
| 04 | リトライと中断 | `task.ts` | `AbortSignal`、やり直すべき失敗の見分け |
| **S** | **型** | | |
| 05 | unknown から型を確かめる | `task.ts` | 型ガード。`any` と `as` を使わない |
| 06 | 状態をユニオン型にする | `task.ts` | ありえない状態を型エラーに。網羅チェック |
| 07 | Pick / Omit / Partial | `task.ts` | 1つの型から用途別の型を作る |
| **S** | **React の土台** | | |
| 08 | useEffect でデータ取得 | `UserList.tsx` | ローディング・失敗・0件・成功、片付け |
| 09 | カスタムフックと競合状態 | `useFetch.ts` | 古い応答の破棄、依存配列の罠 |
| 10 | 状態の置き場所と Context | `placement.ts` `auth.tsx` | 置き場所クイズ、Context の value |
| **A** | **部品設計とテスト** | | |
| 11 | 伝わるフォーム（a11y） | `SignupForm.tsx` | `aria-invalid`、フォーカス、二重送信 |
| 12 | 見た目の部品を切り出す | `UserCard.tsx` ほか | props だけで描ける部品へ分割 |
| 13 | memo / useCallback / useMemo | `Dashboard.tsx` | 描画回数を数えながら最適化 |
| 14 | テストを自分で書く | `TagInput.test.tsx` | わざと壊した9版を見破るテスト |
| 15 | Playwright で E2E を書く | `users.spec.ts` | 通信の差し替え、壊した4版を見破る |
| **B** | **技術選定の材料** | | |
| 16 | サーバーで HTML を作る | `build.tsx` `choose.ts` | SSG の芯を自作、描画方式の選び方 |
| 17 | debounce と遅延読み込み | `debounce.ts` ほか | 入力の間引き、`React.lazy` |
| **C** | **基礎教養** | | |
| 18 | XSS を防ぐ | `CommentView.tsx` | React が防がない2か所 |
| 19 | イベントループとクロージャ | `predict.ts` `closure.ts` | 実行順の予想、リクエストの重複排除 |

**S** から順に。**A** は S が身についてから。**B / C** は面接や技術選定の会話の材料なので、深追いしなくてよいです。

## フォルダ

| 場所 | 中身 |
|---|---|
| `exercises/` | 課題。**あなたが編集するのはここだけ** |
| `solutions/` | 模範解答（課題で編集するファイルだけ入っている）。合格してから見る |
| `shared/` | 課題共通の型・API・テスト道具。読んでよいが、変えない |
| `checker/` | 採点用の「わざと壊した版」（課題14・15）。見ると答えが分かってしまう |
| `playground/` | `npm run dev` で開くページ |
| `scripts/` | 採点・ヒントのスクリプト |

## 使っているもの

React 19 / TypeScript 7 / Vite 8 / Vitest 5 + Testing Library / Playwright 1.65

- Node は 22（macOS 12 で動く最新の LTS）
- Playwright 付属の Chromium は macOS 12 では動かないため、PC の Google Chrome を使う設定（`playwright.config.ts` の `channel: "chrome"`）。macOS 13 以上なら消してよい

## 教材をいじる時（メンテ用）

```bash
npm run verify-solutions   # 模範解答が全課題で合格するか（2〜3分）
```
