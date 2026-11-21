import { describe, expect, it } from "vitest";
import { loadParallel, loadSequential, loadSettled, type Fetcher } from "./task";

// 「同時に何件走っているか」の最大値を記録する偽物の fetcher
function makeFetcher(opts: { failIds?: number[]; delay?: (id: number) => number } = {}) {
  const stats = { running: 0, maxRunning: 0, calls: [] as number[] };
  const fetcher: Fetcher = async (id) => {
    stats.calls.push(id);
    stats.running++;
    stats.maxRunning = Math.max(stats.maxRunning, stats.running);
    await new Promise((r) => setTimeout(r, opts.delay?.(id) ?? 5));
    stats.running--;
    if (opts.failIds?.includes(id)) throw new Error(`user${id} の取得に失敗`);
    return `user${id}`;
  };
  return { fetcher, stats };
}

describe("loadSequential", () => {
  it("順番に1件ずつ取る", async () => {
    const { fetcher, stats } = makeFetcher();
    await expect(loadSequential([1, 2, 3], fetcher)).resolves.toEqual(["user1", "user2", "user3"]);
    expect(stats.maxRunning).toBe(1);
    expect(stats.calls).toEqual([1, 2, 3]);
  });

  it("空なら空配列", async () => {
    const { fetcher } = makeFetcher();
    await expect(loadSequential([], fetcher)).resolves.toEqual([]);
  });
});

describe("loadParallel", () => {
  it("全部同時に走らせる", async () => {
    const { fetcher, stats } = makeFetcher();
    await loadParallel([1, 2, 3, 4], fetcher);
    expect(stats.maxRunning).toBe(4);
  });

  it("終わった順ではなく、ids の順で返す", async () => {
    // id が小さいほど遅く返る
    const { fetcher } = makeFetcher({ delay: (id) => 40 - id * 10 });
    await expect(loadParallel([1, 2, 3], fetcher)).resolves.toEqual(["user1", "user2", "user3"]);
  });

  it("1件でも失敗したら全体が失敗", async () => {
    const { fetcher } = makeFetcher({ failIds: [2] });
    await expect(loadParallel([1, 2, 3], fetcher)).rejects.toThrow("user2 の取得に失敗");
  });
});

describe("loadSettled", () => {
  it("成功と失敗を分ける。全体は失敗しない", async () => {
    const { fetcher, stats } = makeFetcher({ failIds: [2, 4] });
    await expect(loadSettled([1, 2, 3, 4], fetcher)).resolves.toEqual({
      names: ["user1", "user3"],
      failedIds: [2, 4],
    });
    expect(stats.maxRunning).toBe(4);
  });
});
