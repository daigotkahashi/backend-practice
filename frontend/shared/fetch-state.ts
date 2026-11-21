// 取得の状態（課題06で自分で作る型と同じもの）。課題09以降で使う
export type FetchState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };
