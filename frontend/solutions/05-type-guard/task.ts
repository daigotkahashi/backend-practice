import type { User } from "../../shared/users";

export class ParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ParseError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function isUser(value: unknown): value is User {
  return (
    isRecord(value) &&
    !Array.isArray(value) &&
    typeof value.id === "number" &&
    typeof value.name === "string" &&
    typeof value.email === "string" &&
    isRecord(value.company) &&
    typeof value.company.name === "string"
  );
}

export function parseUsers(data: unknown): User[] {
  if (!Array.isArray(data)) throw new ParseError("配列ではありません");
  const index = data.findIndex((item) => !isUser(item));
  if (index !== -1) throw new ParseError(`${index + 1}件目が User の形ではありません`);
  if (!data.every(isUser)) throw new ParseError("配列ではありません"); // 型の絞り込み用（ここには来ない）
  return data;
}
