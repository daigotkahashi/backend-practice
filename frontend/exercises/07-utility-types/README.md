# 07 Pick / Omit / Partial [S]

## ゴール
- 既存の型から、別の型を**作り出せる**（コピペで型を増やさない）
- 「この画面ではこのフィールドだけ」「更新では id を変えられない」を型で表せる

## なぜやるか
API の型を1つ書いたら、一覧用・編集フォーム用・更新リクエスト用…と似た型が必要になります。
コピペすると、APIが変わった時に片方だけ直し忘れます。元の型から作れば、変更が自動で伝わります。

## やること（`task.ts`）
型（`types.check.ts` が tsc で確かめます）:
1. `UserId` … `User` の `id` の型（`number` と直接書かずに、User から取り出す）
2. `UserSummary` … `id` `name` `email` だけを持つ型
3. `UserPatch` … `id` 以外のフィールドを**どれでも・いくつでも**持てる型（全部省略可）
4. `NewUser` … `id` を除いた全フィールドが必須の型（作成時はサーバーが id を振るので）

関数（`task.test.ts` が確かめます）:
5. `toSummary(user)` … `UserSummary` に変換。**余計なフィールドを含めない**
6. `applyPatch(user, patch)` … patch を当てた**新しい** User を返す。元の user は書き換えない
7. `indexById(users)` … id から User を引ける `Map<UserId, User>` を作る

## 確認
```bash
npm run check 07
```
