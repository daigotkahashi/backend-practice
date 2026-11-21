// 動くが、取得・状態・見た目が1ファイルに混ざっている。ここから UserCard と UserGrid を切り出す
import { useEffect, useState } from "react";
import { errorMessage, getUsers } from "../../shared/api";
import type { FetchState } from "../../shared/fetch-state";
import type { User } from "../../shared/users";

export function UserPage() {
  const [state, setState] = useState<FetchState<User[]>>({ status: "loading" });
  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    getUsers(controller.signal)
      .then((users) => setState({ status: "success", data: users }))
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setState({ status: "error", error: errorMessage(error) });
      });
    return () => controller.abort();
  }, []);

  if (state.status === "idle" || state.status === "loading") return <p role="status">読み込み中…</p>;
  if (state.status === "error") return <p role="alert">{state.error}</p>;

  const selected = state.data.find((u) => u.id === selectedId);

  return (
    <section>
      <p>選択中: {selected ? selected.name : "なし"}</p>
      {state.data.length === 0 ? (
        <p>ユーザーがいません</p>
      ) : (
        <ul aria-label="ユーザー一覧" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12, padding: 0, listStyle: "none" }}>
          {state.data.map((user) => (
            <li key={user.id}>
              <button
                aria-pressed={user.id === selectedId}
                onClick={() => setSelectedId(user.id)}
                style={{ display: "grid", gap: 2, width: "100%", textAlign: "left", padding: 12, borderRadius: 8, border: "1px solid #ccc", background: user.id === selectedId ? "#e8eefc" : "white" }}
              >
                <strong>{user.name}</strong>
                <span>{user.email}</span>
                <small>{user.company.name}</small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
