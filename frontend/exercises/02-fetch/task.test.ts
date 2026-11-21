import { describe, expect, it, vi } from "vitest";
import { HttpError } from "../../shared/http";
import { fetchJson, toUserMessage } from "./task";

function stubFetch(body: string, status = 200) {
  const mock = vi.fn(async (_url: RequestInfo | URL, _init?: RequestInit) => new Response(body, { status }));
  vi.stubGlobal("fetch", mock);
  return mock;
}

describe("fetchJson", () => {
  it("200 なら JSON を読んで返す", async () => {
    stubFetch('{"id":1,"name":"Leanne"}');
    await expect(fetchJson("/users/1")).resolves.toEqual({ id: 1, name: "Leanne" });
  });

  it("URL と init（signal など）をそのまま fetch に渡す", async () => {
    const mock = stubFetch("[]");
    const controller = new AbortController();
    await fetchJson("/users", { signal: controller.signal });
    expect(mock).toHaveBeenCalledWith("/users", { signal: controller.signal });
  });

  it("404 なら HttpError を投げる（fetch 自体は失敗しないことに注意）", async () => {
    stubFetch('{"message":"not found"}', 404);
    const error = await fetchJson("/users/999").catch((e: unknown) => e);
    expect(error).toBeInstanceOf(HttpError);
    expect((error as HttpError).status).toBe(404);
    expect((error as HttpError).message).toBe("HTTP 404");
  });

  it("500 でも HttpError を投げる", async () => {
    stubFetch("Internal Server Error", 500);
    await expect(fetchJson("/users")).rejects.toMatchObject({ status: 500 });
  });

  it("JSON として読めない本文なら、分かるエラーにする", async () => {
    stubFetch("<html>maintenance</html>");
    await expect(fetchJson("/users")).rejects.toThrow("JSONとして読めない応答です");
  });

  it("ネットワーク自体の失敗は、そのまま伝わる", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("Failed to fetch"); }));
    await expect(fetchJson("/users")).rejects.toThrow("Failed to fetch");
  });
});

describe("toUserMessage", () => {
  it.each([
    [new HttpError(404), "見つかりませんでした"],
    [new HttpError(500), "サーバーで問題が起きました（HTTP 500）"],
    [new HttpError(503), "サーバーで問題が起きました（HTTP 503）"],
    [new HttpError(400), "リクエストに失敗しました（HTTP 400）"],
    [new Error("Failed to fetch"), "Failed to fetch"],
    ["文字列を throw した", "不明なエラーが発生しました"],
    [undefined, "不明なエラーが発生しました"],
  ])("%s → %s", (input, expected) => {
    expect(toUserMessage(input)).toBe(expected);
  });

  it("中断（AbortError）は利用者に見せない", () => {
    expect(toUserMessage(new DOMException("aborted", "AbortError"))).toBeNull();
  });
});
