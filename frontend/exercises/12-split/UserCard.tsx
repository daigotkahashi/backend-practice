import type { User } from "../../shared/users";

export type UserCardProps = {
  user: User;
  selected: boolean;
  onSelect: (id: number) => void;
};

export function UserCard(props: UserCardProps) {
  // TODO: UserPage.tsx の <li> 部分をここに移す
  void props;
  return null;
}
