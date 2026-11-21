// サーバーでもブラウザでも同じように描ける部品（useEffect も fetch もない）
import type { User } from "../../shared/users";

export function UserPage({ users }: { users: User[] }) {
  return (
    <main>
      <h1>ユーザー一覧</h1>
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            <a href={`/users/${u.id}`}>{u.name}</a> {u.company.name}
          </li>
        ))}
      </ul>
    </main>
  );
}
