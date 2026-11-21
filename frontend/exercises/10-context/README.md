# 10 状態の置き場所と Context [S]

## ゴール
- 状態を「どこに置くか」を、理由つきで選べる
- Context を作り、Provider の外で使われたら分かるエラーにできる
- Context の value が毎回変わると、使っている部品が全部描き直されることを知っている

## なぜやるか
状態の置き場所を間違えると、「別の画面に行ったら入力が消えた」「関係ない所を触ったら全部描き直されて重い」
「URL を共有しても同じ画面が開かない」が起きます。書き方より、**置き場所の判断**が設計の中心です。

## やること
### パート1: 置き場所クイズ（`placement.ts`）
7つの場面に、置き場所を答える。選択肢:
| 答え | 意味 |
|---|---|
| `local` | その部品の useState |
| `lifted` | 共通の親に持ち上げて props で配る |
| `context` | Context で離れた部品にも配る |
| `url` | URL（パス・クエリ）に入れる |
| `server` | サーバーのデータとしてキャッシュする（TanStack Query など） |

### パート2: ログイン状態の Context（`auth.tsx`）
1. `AuthProvider` … `user`（`{ name: string } | null`）を持ち、子孫に配る
2. `useAuth()` … `{ user, login(name), logout() }` を返す
3. Provider の外で `useAuth()` を呼んだら `Error("useAuth は AuthProvider の中で使ってください")`
4. Provider の親が描き直されても、**ログイン状態が変わっていなければ、使う側を描き直させない**

## 確認
```bash
npm run check 10
npm run dev   # http://localhost:5173/#10
```
