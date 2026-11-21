# 05 unknown から型を確かめる [S]

## ゴール
- `any` と `unknown` の違いを説明できる
- 「型はコンパイル時にしか存在しない」ことを、コードで示せる
- 型ガード（`value is User`）を書ける

## なぜやるか
```ts
const users = (await res.json()) as User[]; // ← よく見るが、嘘をつける
```
`as` は「TypeScript を黙らせる」だけで、実行時には何も確かめません。サーバーが違う形を返すと、
エラーは `as` の行ではなく、ずっと後の描画中に `Cannot read properties of undefined` として出ます。
外から来たデータは `unknown` で受け取り、確かめてから型を付けます。

## やること（`task.ts`）
1. `isUser(value)` … `value` が `User` として使えるか確かめる型ガード。確かめるのは:
   `id`（number）, `name`（string）, `email`（string）, `company.name`（string）
2. `parseUsers(data)` … `data` が User の配列なら `User[]` を返す。違えば `ParseError` を投げる
   - 配列でない → `配列ではありません`
   - 何件目かが違う → `2件目が User の形ではありません`（**1から数える**）

**禁止:** `task.ts` の中で `any` と `as User`（`as User[]` も）を使うこと。テストがソースを読んで確かめます。

## 確認
```bash
npm run check 05
```

## 実務では
手で書くのは大変なので、zod や valibot などで「検証関数と型を1つの定義から作る」のが一般的です。
中でやっていることはこの課題と同じです。
