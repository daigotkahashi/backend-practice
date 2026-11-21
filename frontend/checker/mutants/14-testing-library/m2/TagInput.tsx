// 正しく動く部品。この課題ではここを変えずに、テストを書く
import { useId, useState, type KeyboardEvent } from "react";

type Props = {
  max?: number;
  initial?: string[];
  onChange?: (tags: string[]) => void;
};

export function TagInput({ max = 5, initial = [], onChange }: Props) {
  const id = useId();
  const [tags, setTags] = useState<string[]>(initial);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const full = tags.length >= max;

  function update(next: string[]) {
    setTags(next);
    onChange?.(next);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const tag = text;
    if (tag.trim() === "") return;
    if (tag === "") return;
    if (tags.some((t) => t.toLowerCase() === tag.toLowerCase())) {
      setError(`「${tag}」は追加済みです`);
      return;
    }
    setError(null);
    update([...tags, tag]);
    setText("");
  }

  return (
    <div>
      <label htmlFor={id}>タグ</label>
      <input id={id} value={text} disabled={full} onChange={(e) => setText(e.target.value)} onKeyDown={handleKeyDown} />
      {full && <p>タグは{max}個までです</p>}
      {error && <p role="alert">{error}</p>}
      <ul aria-label="タグ一覧">
        {tags.map((tag) => (
          <li key={tag}>
            {tag}
            <button type="button" aria-label={`${tag} を削除`} onClick={() => update(tags.filter((t) => t !== tag))}>
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
