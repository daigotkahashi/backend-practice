## ヒント1
型の取り出しはインデックスアクセス型: `User["id"]`。
一部だけ持つのは `Pick<User, "id" | "name" | "email">`、一部を除くのは `Omit<User, "id">`。

## ヒント2
「全部省略可」は `Partial<...>`。組み合わせられます: `Partial<Omit<User, "id">>`。
`NewUser` は Omit だけで足ります。

## ヒント3
toSummary は `{ id: user.id, name: user.name, email: user.email }` のように**必要なものだけ**書き出します。
`{ ...user }` で返すと、型の上では UserSummary でも、実際には phone なども付いたままになります（テストの `toStrictEqual` が見抜きます）。
applyPatch は `{ ...user, ...patch }`。indexById は `new Map(users.map((u) => [u.id, u]))`。
