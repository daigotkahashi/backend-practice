import { useEffect, useState } from "react";
import { errorMessage, getUsers } from "../../shared/api";
import type { FetchState } from "../../shared/fetch-state";
import type { User } from "../../shared/users";

export function UserList() {
  const [state, setState] = useState<FetchState<User[]>>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const users = await getUsers(controller.signal);
        setState({ status: "success", data: users });
      } catch (error) {
        if (controller.signal.aborted) return;
        setState({ status: "error", error: errorMessage(error) });
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  if (state.status === "idle" || state.status === "loading") return <p role="status">読み込み中…</p>;
  if (state.status === "error") return <p role="alert">{state.error}</p>;
  if (state.data.length === 0) return <p>ユーザーがいません</p>;
  return (
    <ul aria-label="ユーザー一覧">
      {state.data.map((user) => (
        <li key={user.id}>
          <strong>{user.name}</strong> {user.email}
        </li>
      ))}
    </ul>
  );
}
