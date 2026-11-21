// TODO: 4つの状態のユニオン型にする（unknown のままだと types.check.ts が型エラーになる）
export type FetchState<T> = unknown;

export type FetchAction<T> =
  | { type: "start" }
  | { type: "success"; data: T }
  | { type: "failure"; error: string }
  | { type: "reset" };

export function fetchReducer<T>(state: FetchState<T>, action: FetchAction<T>): FetchState<T> {
  // TODO: switch (action.type) で分岐する
  throw new Error("TODO: fetchReducer を実装する");
}

/** ここに来たら型エラーになる関数。switch の default で使う */
export function assertNever(value: never): never {
  throw new Error(`想定していない値: ${JSON.stringify(value)}`);
}

export function label(state: FetchState<unknown[]>): string {
  // TODO: switch (state.status) で4つを書き、default で assertNever(state)
  throw new Error("TODO: label を実装する");
}
