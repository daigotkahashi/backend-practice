import { describe, expect, it, vi } from "vitest";
import { deferred } from "../../shared/test-utils";
import { createCounter, dedupe, once } from "./closure";
import { answers } from "./predict";
import { snippet1, snippet2, snippet3 } from "./snippets";

describe("順番当て", () => {
  it("snippet1", async () => {
    expect(answers.snippet1).toEqual(await snippet1());
  });
  it("snippet2", async () => {
    expect(answers.snippet2).toEqual(await snippet2());
  });
  it("snippet3", async () => {
    expect(answers.snippet3).toEqual(await snippet3());
  });
});

describe("createCounter", () => {
  it("増減でき、外から数を書き換えられない", () => {
    const c = createCounter(10);
    c.increment();
    c.increment();
    c.decrement();
    expect(c.value()).toBe(11);
    expect(Object.keys(c).sort()).toEqual(["decrement", "increment", "value"]);
  });

  it("カウンター同士は独立している", () => {
    const a = createCounter();
    const b = createCounter();
    a.increment();
    expect(a.value()).toBe(1);
    expect(b.value()).toBe(0);
  });
});

describe("once", () => {
  it("最初の1回だけ呼び、以降は同じ結果", () => {
    const fn = vi.fn((x: number) => x * 2);
    const f = once(fn);
    expect(f(1)).toBe(2);
    expect(f(5)).toBe(2);
    expect(fn).toHaveBeenCalledTimes(1);
  });
});

describe("dedupe", () => {
  it("同じ引数で実行中なら、同じ Promise を返し、fn は1回だけ", async () => {
    const d = deferred<string>();
    const fn = vi.fn(() => d.promise);
    const get = dedupe(fn);
    const p1 = get("/users");
    const p2 = get("/users");
    expect(p1).toBe(p2);
    expect(fn).toHaveBeenCalledTimes(1);
    d.resolve("ok");
    await expect(p1).resolves.toBe("ok");
  });

  it("違う引数なら、別々に呼ぶ", () => {
    const fn = vi.fn(() => new Promise<string>(() => {}));
    const get = dedupe(fn);
    void get("/a");
    void get("/b");
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("成功して終わったら忘れ、次は新しく呼ぶ", async () => {
    const fn = vi.fn(async (k: string) => k);
    const get = dedupe(fn);
    await get("/a");
    await get("/a");
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("失敗して終わっても忘れ、次は新しく呼ぶ", async () => {
    const fn = vi.fn(async () => {
      throw new Error("x");
    });
    const get = dedupe(fn);
    await expect(get("/a")).rejects.toThrow("x");
    await expect(get("/a")).rejects.toThrow("x");
    expect(fn).toHaveBeenCalledTimes(2);
  });
});
