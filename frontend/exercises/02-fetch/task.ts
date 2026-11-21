import { HttpError } from "../../shared/http";

/** fetch して JSON を返す。200番台以外は HttpError を投げる */
export async function fetchJson(url: string, init?: RequestInit): Promise<unknown> {
  // TODO
  throw new Error("TODO: fetchJson を実装する");
}

/** エラーを画面に出す文章にする。見せなくていいものは null */
export function toUserMessage(error: unknown): string | null {
  // TODO: HttpError かどうかは instanceof で調べられる
  void HttpError;
  throw new Error("TODO: toUserMessage を実装する");
}
