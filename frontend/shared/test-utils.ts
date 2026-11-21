// テスト用の道具。課題のテストから使う（自分のテストを書く課題14でも使ってよい）
import { vi } from "vitest";

/** fetch を差し替え、決まった JSON を返す。戻り値の mock で呼ばれ方を確認できる */
export function mockFetchJson(body: unknown, init: { status?: number; delayMs?: number } = {}) {
  const { status = 200, delayMs = 0 } = init;
  const mock = vi.fn(async (_input: RequestInfo | URL, options?: RequestInit) => {
    if (delayMs > 0) {
      await new Promise<void>((resolve, reject) => {
        const id = setTimeout(resolve, delayMs);
        options?.signal?.addEventListener("abort", () => {
          clearTimeout(id);
          reject(options.signal!.reason);
        });
      });
    }
    options?.signal?.throwIfAborted();
    return new Response(JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json" },
    });
  });
  vi.stubGlobal("fetch", mock);
  return mock;
}

/** 外から resolve / reject できる Promise。「どちらが先に返るか」をテストで決めたい時に使う */
export function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}
