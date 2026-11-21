## ヒント1
`useEffect(() => { ... }, [])` に渡す関数は、片付け関数（または何も）を返す決まりです。async 関数は Promise を返すので渡せません。
中で async 関数を作って呼びます。
```ts
useEffect(() => {
  const controller = new AbortController();
  async function load() { /* ここで await */ }
  void load();
  return () => controller.abort();
}, []);
```

## ヒント2
状態は `useState<FetchState<User[]>>({ status: "loading" })`。
`try { const users = await getUsers(controller.signal); setState(...) } catch (error) { ... }`。
中断されると getUsers は AbortError で失敗します。`if (controller.signal.aborted) return;` で無視します。

## ヒント3
描き分けは early return が読みやすいです。
```tsx
if (state.status === "loading") return <p role="status">読み込み中…</p>;
if (state.status === "error") return <p role="alert">{state.error}</p>;
```
`<li key={user.id}>` の key は配列の位置ではなく id。
