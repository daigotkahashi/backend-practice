## ヒント1
debounce は「タイマーの id を、外側の関数の変数に覚えておく」（クロージャ）。
```ts
let id: ReturnType<typeof setTimeout> | undefined;
const debounced = (...args: A) => {
  clearTimeout(id);
  id = setTimeout(() => fn(...args), ms);
};
```
`.cancel` は `Object.assign(debounced, { cancel: () => ... })` で付けられます。

## ヒント2
SearchBox では、debounce した関数を**描画のたびに作り直さない**こと（作り直すと、前のタイマーを見失う）。
`useMemo(() => debounce((q: string) => onSearchRef.current(q), 300), [])` のように1回だけ作ります。
onSearch は課題09と同じく ref に入れておくと、最新のものを呼べます。
アンマウントは `useEffect(() => () => debounced.cancel(), [debounced])`。

## ヒント3
遅延読み込みは、モジュールの一番上で:
```tsx
const HeavyChart = lazy(() => import("./HeavyChart"));
```
`import("./HeavyChart")` は呼ばれた時に初めて読み込みます。lazy はそれを「描画された時に呼ぶ」ようにします。
ボタンで `show` を true にし、`{show && <Suspense fallback={<p>グラフを読み込み中…</p>}><HeavyChart /></Suspense>}`。
