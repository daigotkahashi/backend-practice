import { useEffect, useState } from "react";
import { errorMessage, getUsers } from "../../shared/api";
import type { FetchState } from "../../shared/fetch-state";
import type { User } from "../../shared/users";
import { UserGrid } from "./UserGrid";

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
      <UserGrid users={state.data} selectedId={selectedId} onSelect={setSelectedId} />
    </section>
  );
}
