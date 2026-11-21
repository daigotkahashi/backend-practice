## ヒント1
1本の形はいつも同じ「準備 → 操作 → 確認」です。
```tsx
it("Enter でタグを追加し、入力欄を空にする", async () => {
  const user = userEvent.setup();
  render(<TagInput />);
  const input = screen.getByLabelText("タグ");
  await user.type(input, "react{Enter}");
  expect(screen.getByRole("listitem")).toHaveTextContent("react");
  expect(input).toHaveValue("");
});
```

## ヒント2
「追加されない」ことは `expect(screen.queryAllByRole("listitem")).toHaveLength(0)` のように確かめます（`getBy` は見つからないと例外、`queryBy` は null）。
空白の除去は「`"  react "` を入れて、表示が `react` ちょうどか」。`toHaveTextContent` は部分一致なので、`within(item).getByText("react", { exact: true })` か、削除ボタンの名前 `react を削除` で確かめると厳密です。

## ヒント3
見逃しやすい壊れ方:
- 重複判定が大文字小文字を区別してしまう → `React` の後に `react` を入れる
- 削除で別のタグが消える → 3つ入れて**真ん中**を消し、残り2つを確かめる
- 上限で止まらない → `max={2}` にして2つ入れ、`toBeDisabled()` と文言
- onChange の中身 → `toHaveBeenLastCalledWith(["a", "b"])` で配列そのものを確かめる
