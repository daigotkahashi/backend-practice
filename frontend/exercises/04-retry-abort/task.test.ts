import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HttpError } from "../../shared/http";
import { abortableSleep, retry } from "./task";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

function settle<T>(p: Promise<T>) {
  const s = { done: false, value: undefined as T | undefined, error: undefined as unknown };
  p.then((v) => Object.assign(s, { done: true, value: v }), (e) => Object.assign(s, { done: true, error: e }));
  return s;
}

describe("abortableSleep", () => {
  it("時間が経てば完了する", async () => {
    const s = settle(abortableSleep(100));
    await vi.advanceTimersByTimeAsync(100);
    expect(s.done).toBe(true);
    expect(s.error).toBeUndefined();
  });

  it("途中で中断されたら、すぐ reason で失敗し、タイマーも止める", async () => {
    const c = new AbortController();
    const s = settle(abortableSleep(1000, c.signal));
    await vi.advanceTimersByTimeAsync(10);
    c.abort(new Error("画面を離れた"));
    await vi.advanceTimersByTimeAsync(0);
    expect((s.error as Error).message).toBe("画面を離れた");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("最初から中断済みなら、待たずに失敗する", async () => {
    const c = new AbortController();
    c.abort(new Error("もう要らない"));
    const s = settle(abortableSleep(1000, c.signal));
    await vi.advanceTimersByTimeAsync(0);
    expect((s.error as Error).message).toBe("もう要らない");
  });
});

describe("retry", () => {
  it("1回目で成功すればそのまま返す", async () => {
    const fn = vi.fn(async () => "ok");
    const s = settle(retry(fn, { times: 3, delayMs: 100 }));
    await vi.advanceTimersByTimeAsync(0);
    expect(s.value).toBe("ok");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("失敗したら delayMs 待ってやり直す。attempt は1から数える", async () => {
    const fn = vi.fn(async (attempt: number) => {
      if (attempt < 3) throw new HttpError(503);
      return `attempt ${attempt}`;
    });
    const s = settle(retry(fn, { times: 3, delayMs: 100 }));
    await vi.advanceTimersByTimeAsync(0);
    expect(fn).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(99);
    expect(fn).toHaveBeenCalledTimes(1); // まだ待っている
    await vi.advanceTimersByTimeAsync(1);
    expect(fn).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(100);
    expect(s.value).toBe("attempt 3");
    expect(fn.mock.calls.map((c) => c[0])).toEqual([1, 2, 3]);
  });

  it("times 回すべて失敗したら、最後のエラーで失敗する", async () => {
    let n = 0;
    const fn = vi.fn(async () => { throw new Error(`失敗${++n}`); });
    const s = settle(retry(fn, { times: 3, delayMs: 100 }));
    await vi.advanceTimersByTimeAsync(1000);
    expect(fn).toHaveBeenCalledTimes(3);
    expect((s.error as Error).message).toBe("失敗3");
  });

  it("400番台の HttpError はやり直さない", async () => {
    const fn = vi.fn(async () => { throw new HttpError(404); });
    const s = settle(retry(fn, { times: 5, delayMs: 100 }));
    await vi.advanceTimersByTimeAsync(1000);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(s.error).toBeInstanceOf(HttpError);
  });

  it("待っている間に中断されたら、やり直さずに reason で失敗する", async () => {
    const c = new AbortController();
    const fn = vi.fn(async () => { throw new HttpError(503); });
    const s = settle(retry(fn, { times: 5, delayMs: 1000, signal: c.signal }));
    await vi.advanceTimersByTimeAsync(10);
    c.abort(new Error("中断"));
    await vi.advanceTimersByTimeAsync(5000);
    expect(fn).toHaveBeenCalledTimes(1);
    expect((s.error as Error).message).toBe("中断");
  });

  it("始める前から中断済みなら、fn を呼ばない", async () => {
    const c = new AbortController();
    c.abort(new Error("中断済み"));
    const fn = vi.fn(async () => "ok");
    const s = settle(retry(fn, { times: 3, delayMs: 100, signal: c.signal }));
    await vi.advanceTimersByTimeAsync(0);
    expect(fn).not.toHaveBeenCalled();
    expect((s.error as Error).message).toBe("中断済み");
  });
});
