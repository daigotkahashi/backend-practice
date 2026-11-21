import type { User } from "../../shared/users";

// TODO: 4つの型を、User から作る（unknown のままだと型チェックが通らない）
export type UserId = unknown;
export type UserSummary = unknown;
export type UserPatch = unknown;
export type NewUser = unknown;

export function toSummary(user: User): UserSummary {
  // TODO
  throw new Error("TODO: toSummary を実装する");
}

export function applyPatch(user: User, patch: UserPatch): User {
  // TODO
  throw new Error("TODO: applyPatch を実装する");
}

export function indexById(users: User[]): Map<UserId, User> {
  // TODO
  throw new Error("TODO: indexById を実装する");
}
