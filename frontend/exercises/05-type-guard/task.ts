import type { User } from "../../shared/users";

export class ParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ParseError";
  }
}

/** value が User として使えるなら true。戻り値の型 `value is User` で、呼び出し側の型が絞り込まれる */
export function isUser(value: unknown): value is User {
  // TODO: typeof と、null でないことの確認を組み合わせる
  throw new Error("TODO: isUser を実装する");
}

/** data が User の配列なら User[] として返す。違えば ParseError */
export function parseUsers(data: unknown): User[] {
  // TODO
  throw new Error("TODO: parseUsers を実装する");
}
