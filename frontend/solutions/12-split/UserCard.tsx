import type { User } from "../../shared/users";

export type UserCardProps = {
  user: User;
  selected: boolean;
  onSelect: (id: number) => void;
};

export function UserCard({ user, selected, onSelect }: UserCardProps) {
  return (
    <li>
      <button
        aria-pressed={selected}
        onClick={() => onSelect(user.id)}
        style={{ display: "grid", gap: 2, width: "100%", textAlign: "left", padding: 12, borderRadius: 8, border: "1px solid #ccc", background: selected ? "#e8eefc" : "white" }}
      >
        <strong>{user.name}</strong>
        <span>{user.email}</span>
        <small>{user.company.name}</small>
      </button>
    </li>
  );
}
