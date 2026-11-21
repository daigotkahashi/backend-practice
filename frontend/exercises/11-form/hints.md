## ヒント1
ラベルは `<label htmlFor="email">メールアドレス</label><input id="email" />` か、`<label>メールアドレス <input /></label>`。
id の重複を避けるなら `useId()` で作ります。
入力は `useState` で持つ（制御コンポーネント）。送信は `<form onSubmit={(e) => { e.preventDefault(); ... }}>`。

## ヒント2
エラーは `{ email?: string; password?: string }` の state にして、送信時に検証関数で作ります。
```tsx
<input id={emailId} aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? `${emailId}-error` : undefined} />
{errors.email && <p id={`${emailId}-error`}>{errors.email}</p>}
```

## ヒント3
フォーカスは `useRef<HTMLInputElement>(null)` を各入力欄に付け、検証後に `ref.current?.focus()`。
送信状態は `"idle" | "submitting" | "success" | "error"` のユニオンにすると楽です。
`await onSubmit(values)` を try/catch で包み、finally ではなく成功・失敗それぞれで状態を変えます。
