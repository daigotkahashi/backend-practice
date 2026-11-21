import type { User } from "../../shared/users";

export type UserId = User["id"];
export type UserSummary = Pick<User, "id" | "name" | "email">;
export type UserPatch = Partial<Omit<User, "id">>;
export type NewUser = Omit<User, "id">;

export function toSummary(user: User): UserSummary {
  return { id: user.id, name: user.name, email: user.email };
}

export function applyPatch(user: User, patch: UserPatch): User {
  return { ...user, ...patch };
}

export function indexById(users: User[]): Map<UserId, User> {
  return new Map(users.map((user) => [user.id, user]));
}
