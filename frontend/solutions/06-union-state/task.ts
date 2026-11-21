export type FetchState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

export type FetchAction<T> =
  | { type: "start" }
  | { type: "success"; data: T }
  | { type: "failure"; error: string }
  | { type: "reset" };

export function fetchReducer<T>(state: FetchState<T>, action: FetchAction<T>): FetchState<T> {
  switch (action.type) {
    case "start":
      return { status: "loading" };
    case "success":
      if (state.status !== "loading") return state;
      return { status: "success", data: action.data };
    case "failure":
      if (state.status !== "loading") return state;
      return { status: "error", error: action.error };
    case "reset":
      return { status: "idle" };
  }
}

export function assertNever(value: never): never {
  throw new Error(`想定していない値: ${JSON.stringify(value)}`);
}

export function label(state: FetchState<unknown[]>): string {
  switch (state.status) {
    case "idle":
      return "未取得";
    case "loading":
      return "読み込み中…";
    case "success":
      return `${state.data.length}件`;
    case "error":
      return `エラー: ${state.error}`;
    default:
      return assertNever(state);
  }
}
