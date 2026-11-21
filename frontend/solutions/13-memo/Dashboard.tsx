import { memo, useCallback, useMemo, useState } from "react";
import type { User } from "../../shared/users";
import { recordRender, renderCount } from "./render-log";
import { computeStats } from "./stats";

type RowProps = {
  user: User;
  selected: boolean;
  onSelect: (id: number) => void;
};

// props が前回と === で同じなら描き直さない
export const Row = memo(function Row({ user, selected, onSelect }: RowProps) {
  recordRender(`row-${user.id}`);
  return (
    <li>
      <button aria-pressed={selected} onClick={() => onSelect(user.id)}>
        {user.name}
      </button>
      <small> 描画 {renderCount(`row-${user.id}`)}回</small>
    </li>
  );
});

export function Dashboard({ users }: { users: User[] }) {
  const [count, setCount] = useState(0);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // users が変わった時だけ計算し直す
  const stats = useMemo(() => computeStats(users), [users]);
  const visible = users.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()));

  // 関数型の更新にすると selectedId を依存に入れずに済み、関数が作り直されない
  const handleSelect = useCallback((id: number) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <section>
      <p>
        全{stats.total}人 / 会社{stats.companies}社
      </p>
      <button onClick={() => setCount((c) => c + 1)}>カウント {count}</button>
      <label>
        絞り込み <input value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <ul aria-label="ユーザー一覧">
        {visible.map((user) => (
          <Row key={user.id} user={user} selected={user.id === selectedId} onSelect={handleSelect} />
        ))}
      </ul>
    </section>
  );
}
