// 動くが最適化していない。動きを変えずに、README の4条件を満たすように直す
import { useState } from "react";
import type { User } from "../../shared/users";
import { recordRender, renderCount } from "./render-log";
import { computeStats } from "./stats";

type RowProps = {
  user: User;
  selected: boolean;
  onSelect: (id: number) => void;
};

export function Row({ user, selected, onSelect }: RowProps) {
  recordRender(`row-${user.id}`);
  return (
    <li>
      <button aria-pressed={selected} onClick={() => onSelect(user.id)}>
        {user.name}
      </button>
      <small> 描画 {renderCount(`row-${user.id}`)}回</small>
    </li>
  );
}

export function Dashboard({ users }: { users: User[] }) {
  const [count, setCount] = useState(0);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const stats = computeStats(users);
  const visible = users.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (id: number) => {
    setSelectedId(id === selectedId ? null : id);
  };

  return (
    <section>
      <p>
        全{stats.total}人 / 会社{stats.companies}社
      </p>
      <button onClick={() => setCount(count + 1)}>カウント {count}</button>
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
