## ヒント1
ユニオン型は `|` でつなぎます。共通のキー（ここでは `status`）に**文字列リテラル型**を置くのがコツ。
```ts
export type FetchState<T> =
  | { status: "idle" }
  | { status: "success"; data: T }
  | ...
```

## ヒント2
reducer は `switch (action.type)`。`success` / `failure` では最初に
`if (state.status !== "loading") return state;` で古い結果を捨てます。
新しい状態は `{ status: "success", data: action.data }` のように**新しいオブジェクト**で返します。

## ヒント3
label の `default: return assertNever(state);` は、上の case で4つ全部を return していれば、
`state` の型が `never` まで絞り込まれるので通ります。1つ書き忘れると、そこが型エラーになります。
わざと case を1つ消して、エラーが出るのを見ておくと理解が深まります。
