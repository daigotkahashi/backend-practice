// このファイルは実行されない。tsc（型チェック）だけが読む。
// 「@ts-expect-error」を付けた次の行が、エラーにならないと、それ自体がエラーになる。
import type { FetchState } from "./task";

export const ok: FetchState<number>[] = [
  { status: "idle" },
  { status: "loading" },
  { status: "success", data: 1 },
  { status: "error", error: "失敗" },
];

// @ts-expect-error 成功なのに data がない
export const noData: FetchState<number> = { status: "success" };

// @ts-expect-error ローディング中は data を持てない
export const loadingWithData: FetchState<number> = { status: "loading", data: 1 };

// @ts-expect-error data の型が違う
export const wrongData: FetchState<number> = { status: "success", data: "1" };

// @ts-expect-error 存在しない状態
export const unknownStatus: FetchState<number> = { status: "done" };

// status で分岐すると、中では data に触れる
export function narrow(state: FetchState<number>): number {
  if (state.status === "success") return state.data;
  // @ts-expect-error success 以外では data に触れない
  return state.data;
}
