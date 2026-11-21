import type { User } from "../../shared/users";

export type UserGridProps = {
  users: User[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  emptyText?: string;
};

export function UserGrid(props: UserGridProps) {
  // TODO: UserPage.tsx の <ul> 部分をここに移し、UserCard を使う
  void props;
  return null;
}
