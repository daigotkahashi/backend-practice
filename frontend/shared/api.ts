// 課題02・05で自分で書く内容の「完成版」。課題08以降の React の課題はこれを使う。
import { HttpError } from "./http";
import { USERS_URL, type User } from "./users";

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

function isUser(v: unknown): v is User {
  return (
    isRecord(v) &&
    typeof v.id === "number" &&
    typeof v.name === "string" &&
    typeof v.email === "string" &&
    isRecord(v.company) &&
    typeof v.company.name === "string"
  );
}

export function parseUsers(data: unknown): User[] {
  if (!Array.isArray(data) || !data.every(isUser)) {
    throw new Error("サーバーの応答が想定した形ではありません");
  }
  return data;
}

export async function getUsers(signal?: AbortSignal): Promise<User[]> {
  const res = await fetch(USERS_URL, { signal });
  if (!res.ok) throw new HttpError(res.status, `ユーザー一覧の取得に失敗しました（HTTP ${res.status}）`);
  return parseUsers(await res.json());
}

export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "不明なエラーが発生しました";
}
