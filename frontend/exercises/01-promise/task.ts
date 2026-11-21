export class TimeoutError extends Error {
  constructor(ms: number) {
    super(`${ms}ms 以内に終わりませんでした`);
    this.name = "TimeoutError";
  }
}

/** ms ミリ秒後に完了する Promise を返す */
export function sleep(ms: number): Promise<void> {
  // TODO: new Promise と setTimeout で書く
  throw new Error("TODO: sleep を実装する");
}

/** promise が ms 以内に決着しなければ TimeoutError で失敗させる */
export function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  // TODO
  throw new Error("TODO: withTimeout を実装する");
}
