import { isUser, type User } from "../types/user";

export const USERS_URL = "https://jsonplaceholder.typicode.com/users";

// API呼び出しはコンポーネントの外に置く。
// React と無関係な普通の async 関数なので、単体で読めるし、テストもしやすい。
export async function fetchUsers(signal?: AbortSignal): Promise<User[]> {
  const res = await fetch(USERS_URL, { signal });

  // fetch は 404 や 500 でも reject しない（reject するのはネットワーク断など）。
  // ステータスを自分で確かめないと、エラーページのJSONを「成功」として描画してしまう。
  if (!res.ok) {
    throw new Error(`ユーザー一覧の取得に失敗しました（HTTP ${res.status}）`);
  }

  // res.json() の戻り値は Promise<any>。any のまま使わず unknown に入れ直す。
  const data: unknown = await res.json();

  if (!Array.isArray(data) || !data.every(isUser)) {
    throw new Error("サーバーの応答が想定した形ではありません");
  }
  return data; // ここで初めて User[] として扱える（every(isUser) が型を絞り込んでいる）
}

// catch に来る値は unknown。Error とは限らない（throw "文字列" もできてしまうため）。
export function toMessage(error: unknown): string {
  return error instanceof Error ? error.message : "不明なエラーが発生しました";
}
