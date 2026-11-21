import { useState } from "react";
import { parseUsers } from "../../shared/api";
import { USERS_URL } from "../../shared/users";
import { useFetch } from "./useFetch";

// id を素早く切り替えて、古い結果が出ないことを Network タブと見比べる
export default function Preview() {
  const [id, setId] = useState<number | null>(1);
  const state = useFetch(id === null ? null : `${USERS_URL}?id=${id}`, (d) => parseUsers(d)[0] ?? null);
  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button onClick={() => setId(null)}>なし</button>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} onClick={() => setId(n)} aria-pressed={id === n}>
            id={n}
          </button>
        ))}
      </div>
      <pre>{JSON.stringify(state, null, 2).slice(0, 400)}</pre>
    </div>
  );
}
