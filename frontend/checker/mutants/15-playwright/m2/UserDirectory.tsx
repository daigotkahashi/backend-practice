// テスト対象のアプリ。この課題では変更しない
import { useEffect, useState } from "react";
import { HttpError } from "../../../shared/http";
import { getUsers } from "../../../shared/api";
import type { FetchState } from "../../../shared/fetch-state";
import type { User } from "../../../shared/users";

export function UserDirectory() {
  const [state, setState] = useState<FetchState<User[]>>({ status: "loading" });
  const [query, setQuery] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    getUsers(controller.signal)
      .then((users) => setState({ status: "success", data: users }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        const message = error instanceof HttpError ? `取得に失敗しました（HTTP ${error.status}）` : "取得に失敗しました";
        void message;
        setState({ status: "success", data: [] });
      });
    return () => controller.abort();
  }, []);

  const visible =
    state.status === "success"
      ? state.data.filter((u) => u.name.toLowerCase().includes(query.trim().toLowerCase()))
      : [];

  return (
    <main style={{ fontFamily: "system-ui", maxWidth: 640, margin: "24px auto", padding: "0 16px" }}>
      <h1>ユーザー名簿</h1>
      <label>
        名前で検索 <input value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      {state.status === "loading" && <p role="status">読み込み中…</p>}
      {state.status === "error" && <p role="alert">{state.error}</p>}
      {state.status === "success" &&
        (visible.length === 0 ? (
          <p>該当するユーザーはいません</p>
        ) : (
          <ul aria-label="ユーザー一覧">
            {visible.map((u) => (
              <li key={u.id}>
                {u.name} <small>{u.email}</small>
              </li>
            ))}
          </ul>
        ))}
    </main>
  );
}
