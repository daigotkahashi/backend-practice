import type { User } from "../../shared/users";
import { UserCard } from "./UserCard";

export type UserGridProps = {
  users: User[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  emptyText?: string;
};

export function UserGrid({ users, selectedId, onSelect, emptyText = "ユーザーがいません" }: UserGridProps) {
  if (users.length === 0) return <p>{emptyText}</p>;
  return (
    <ul aria-label="ユーザー一覧" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12, padding: 0, listStyle: "none" }}>
      {users.map((user) => (
        <UserCard key={user.id} user={user} selected={user.id === selectedId} onSelect={onSelect} />
      ))}
    </ul>
  );
}
