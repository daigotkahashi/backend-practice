import { HttpError } from "../../shared/http";

export async function fetchJson(url: string, init?: RequestInit): Promise<unknown> {
  const res = await fetch(url, init);
  if (!res.ok) throw new HttpError(res.status);
  try {
    return await res.json();
  } catch {
    throw new Error("JSONとして読めない応答です");
  }
}

export function toUserMessage(error: unknown): string | null {
  if (error instanceof HttpError) {
    if (error.status === 404) return "見つかりませんでした";
    if (error.status >= 500) return `サーバーで問題が起きました（HTTP ${error.status}）`;
    return `リクエストに失敗しました（HTTP ${error.status}）`;
  }
  if (error instanceof Error && error.name === "AbortError") return null;
  if (error instanceof Error) return error.message;
  return "不明なエラーが発生しました";
}
