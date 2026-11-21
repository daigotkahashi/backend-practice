## ヒント1
まず UserPage の `<li>...</li>` を丸ごと UserCard の return に移し、
`user.id === selectedId` を `selected`、`setSelectedId(user.id)` を `onSelect(user.id)` に置き換えます。

## ヒント2
UserGrid は `users.length === 0` なら `<p>{emptyText}</p>`、それ以外は `<ul aria-label="ユーザー一覧">` に
`users.map((u) => <UserCard key={u.id} user={u} selected={u.id === selectedId} onSelect={onSelect} />)`。
省略時の値は引数の分割代入で `{ emptyText = "ユーザーがいません" }`。

## ヒント3
UserPage は `<UserGrid users={state.data} selectedId={selectedId} onSelect={setSelectedId} />` だけになります。
`setSelectedId` は `(id: number) => void` として渡せます（React が同じ関数を保ち続けるので、memo とも相性がいい）。
インラインの style は、見た目の部品側（UserCard）へ一緒に移します。
