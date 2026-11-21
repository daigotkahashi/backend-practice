## ヒント1
`unknown` のままでは `value.id` に触れません。まず「null でないオブジェクト」だと確かめる小さな型ガードを作ると楽です。
```ts
function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}
```
これを通った後は `v.id` に触れる（型は unknown）ので、さらに `typeof v.id === "number"` と続けます。

## ヒント2
`typeof null === "object"` です。null の確認を忘れると、`company: null` のテストが落ちます。
`company.name` を見る前に、`company` も isRecord で確かめます。

## ヒント3
parseUsers は `Array.isArray(data)` で配列か確かめ、`data.findIndex((item) => !isUser(item))` で最初の不正な位置を探します。
-1 でなければ `${index + 1}件目が…` で投げる。全部 OK なら、`data.every(isUser)` を通した後の `data` は `User[]` に絞り込まれています。
