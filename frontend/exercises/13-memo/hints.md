## ヒント1
条件1・4: Row を `memo(function Row(...) {...})` で包みます。
ただしそれだけでは効きません。`handleSelect` が描画のたびに新しい関数なので、props が毎回「違う」と判定されます。

## ヒント2
`useCallback(fn, [selectedId])` にすると、カウントでは効くようになりますが、選択のたびに selectedId が変わって関数も作り直され、
全部の行が描き直されます（条件3が落ちる）。
selectedId を依存に入れずに済む書き方があります: `setSelectedId((prev) => ...)`（関数型の更新）。

## ヒント3
条件2: `const stats = useMemo(() => computeStats(users), [users]);`
`visible` の filter は useMemo しなくても条件を満たせます（各行に渡しているのは users の中の同じオブジェクトなので）。
「全部に付ける」のではなく、テストが落ちる所にだけ付けるのが、この課題の練習です。
