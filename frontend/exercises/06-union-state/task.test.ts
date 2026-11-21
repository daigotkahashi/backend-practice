import { describe, expect, it } from "vitest";
import { fetchReducer, label, type FetchState } from "./task";

type S = FetchState<string[]>;
const idle: S = { status: "idle" };
const loading: S = { status: "loading" };

describe("fetchReducer", () => {
  it("start で loading になる", () => {
    expect(fetchReducer(idle, { type: "start" })).toEqual({ status: "loading" });
  });

  it("loading 中に success が来たら success", () => {
    expect(fetchReducer(loading, { type: "success", data: ["a"] })).toEqual({ status: "success", data: ["a"] });
  });

  it("loading 中に failure が来たら error", () => {
    expect(fetchReducer(loading, { type: "failure", error: "500" })).toEqual({ status: "error", error: "500" });
  });

  it("reset で idle に戻る", () => {
    expect(fetchReducer({ status: "error", error: "x" }, { type: "reset" })).toEqual({ status: "idle" });
  });

  it("loading 中でなければ success / failure は無視する（同じ state を返す）", () => {
    const done: S = { status: "success", data: ["new"] };
    expect(fetchReducer(done, { type: "success", data: ["old"] })).toBe(done);
    expect(fetchReducer(idle, { type: "failure", error: "x" })).toBe(idle);
  });

  it("元の state を書き換えない", () => {
    const before = Object.freeze({ status: "loading" }) as S;
    expect(() => fetchReducer(before, { type: "success", data: [] })).not.toThrow();
  });
});

describe("label", () => {
  it.each<[FetchState<unknown[]>, string]>([
    [{ status: "idle" }, "未取得"],
    [{ status: "loading" }, "読み込み中…"],
    [{ status: "success", data: [1, 2, 3] }, "3件"],
    [{ status: "error", error: "HTTP 500" }, "エラー: HTTP 500"],
  ])("%j → %s", (state, expected) => {
    expect(label(state)).toBe(expected);
  });
});
