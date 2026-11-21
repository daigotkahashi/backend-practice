## ヒント1
骨組みは課題08と同じです。依存配列を `[url]` にすると、url が変わるたびに
「前の effect の片付け（abort）→ 新しい effect」の順で動きます。
url が null の時は `setState({ status: "idle" })` して return。

## ヒント2
「古い応答を無視する」は、片付けで abort した後、`controller.signal.aborted` を見て setState しないことで実現できます。
fetch が中断を無視して応答を返してきても、自分の effect が片付け済みなら signal.aborted は true です。
`res.json()` の後、`parse` の後など、**await の後で毎回**確かめるのが確実です。

## ヒント3
parse を依存配列に入れると、毎回新しい関数なので effect が毎回走り、無限ループします。
入れずに済ませるには「最新の parse を ref に入れておき、effect の中では ref から読む」:
```ts
const parseRef = useRef(parse);
useEffect(() => { parseRef.current = parse; });
```
（React 19.2 以降の `useEffectEvent` でも同じことができます）
