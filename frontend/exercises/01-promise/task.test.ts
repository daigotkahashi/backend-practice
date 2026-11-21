import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { sleep, TimeoutError, withTimeout } from "./task";

// 偽物の時計。advanceTimersByTimeAsync で時間を進めるので、テストは一瞬で終わる
beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

function track<T>(p: Promise<T>) {
  const t = { settled: false, value: undefined as T | undefined, error: undefined as unknown };
  p.then(
    (v) => Object.assign(t, { settled: true, value: v }),
    (e) => Object.assign(t, { settled: true, error: e }),
  );
  return t;
}

describe("sleep", () => {
  it("指定した時間が経つまで完了しない", async () => {
    const t = track(sleep(1000));
    await vi.advanceTimersByTimeAsync(999);
    expect(t.settled).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(t.settled).toBe(true);
  });

  it("Promise を返す", () => {
    expect(sleep(10)).toBeInstanceOf(Promise);
  });
});

describe("withTimeout", () => {
  it("間に合えば、その値で成功する", async () => {
    const t = track(withTimeout(sleep(100).then(() => "ok"), 500));
    await vi.advanceTimersByTimeAsync(100);
    expect(t.value).toBe("ok");
  });

  it("間に合わなければ TimeoutError で失敗する", async () => {
    const t = track(withTimeout(sleep(1000), 500));
    await vi.advanceTimersByTimeAsync(500);
    expect(t.error).toBeInstanceOf(TimeoutError);
    expect((t.error as Error).message).toBe("500ms 以内に終わりませんでした");
  });

  it("元の Promise の失敗は、そのまま伝える", async () => {
    const boom = new Error("boom");
    const t = track(withTimeout(sleep(100).then(() => Promise.reject(boom)), 500));
    await vi.advanceTimersByTimeAsync(100);
    expect(t.error).toBe(boom);
  });

  it("先に決着したら、タイムアウト用のタイマーを止めている", async () => {
    const t = track(withTimeout(sleep(100), 5000));
    await vi.advanceTimersByTimeAsync(100);
    expect(t.settled).toBe(true);
    expect(vi.getTimerCount()).toBe(0); // 残っていたら clearTimeout 忘れ
  });

  it("失敗で決着した時も、タイマーを止めている", async () => {
    const t = track(withTimeout(Promise.reject(new Error("x")), 5000));
    await vi.advanceTimersByTimeAsync(0);
    expect(t.settled).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
  });
});
