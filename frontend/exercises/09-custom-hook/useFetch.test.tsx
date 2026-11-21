// @vitest-environment jsdom
import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { deferred, mockFetchJson } from "../../shared/test-utils";
import { useFetch } from "./useFetch";

const asNames = (d: unknown) => (d as { name: string }[]).map((u) => u.name);

describe("useFetch", () => {
  it("url が null なら idle で、fetch しない", () => {
    const fetchMock = mockFetchJson([]);
    const { result } = renderHook(() => useFetch(null, asNames));
    expect(result.current).toEqual({ status: "idle" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("loading → success。data は parse を通した値", async () => {
    mockFetchJson([{ name: "Leanne" }], { delayMs: 10 });
    const { result } = renderHook(() => useFetch("/users", asNames));
    expect(result.current).toEqual({ status: "loading" });
    await waitFor(() => expect(result.current).toEqual({ status: "success", data: ["Leanne"] }));
  });

  it("200番台以外なら error（HTTP 500 の形）", async () => {
    mockFetchJson({}, { status: 500 });
    const { result } = renderHook(() => useFetch("/users", asNames));
    await waitFor(() => expect(result.current).toEqual({ status: "error", error: "HTTP 500" }));
  });

  it("parse が投げたら、その message で error", async () => {
    mockFetchJson({ unexpected: true });
    const parse = () => {
      throw new Error("形が違います");
    };
    const { result } = renderHook(() => useFetch("/users", parse));
    await waitFor(() => expect(result.current).toEqual({ status: "error", error: "形が違います" }));
  });

  it("parse を毎回新しい関数で渡されても、取り直さない（無限ループしない）", async () => {
    const fetchMock = mockFetchJson([{ name: "Leanne" }]);
    const { result, rerender } = renderHook(() => useFetch("/users", (d) => asNames(d)));
    await waitFor(() => expect(result.current.status).toBe("success"));
    rerender();
    rerender();
    await new Promise((r) => setTimeout(r, 20));
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("url が変わったら、前の通信を中断して取り直す", async () => {
    const fetchMock = mockFetchJson([{ name: "x" }], { delayMs: 50 });
    const { result, rerender } = renderHook(({ url }) => useFetch(url, asNames), {
      initialProps: { url: "/users?q=a" },
    });
    rerender({ url: "/users?q=ab" });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[0]?.[1]?.signal?.aborted).toBe(true);
    expect(fetchMock.mock.calls[1]?.[0]).toBe("/users?q=ab");
    await waitFor(() => expect(result.current.status).toBe("success"));
  });

  it("古い応答が新しい応答より後に届いても、新しい方を表示し続ける", async () => {
    // 中断を無視して応答を返してくる fetch（遅いプロキシなど、現実にもある）
    const responses = new Map<string, ReturnType<typeof deferred<Response>>>();
    vi.stubGlobal(
      "fetch",
      vi.fn((url: string) => {
        const d = deferred<Response>();
        responses.set(url, d);
        return d.promise;
      }),
    );
    const json = (body: unknown) => new Response(JSON.stringify(body));

    const { result, rerender } = renderHook(({ url }) => useFetch(url, asNames), {
      initialProps: { url: "/users?q=a" },
    });
    rerender({ url: "/users?q=ab" });

    await act(async () => responses.get("/users?q=ab")!.resolve(json([{ name: "新しい結果" }])));
    await waitFor(() => expect(result.current).toEqual({ status: "success", data: ["新しい結果"] }));

    await act(async () => responses.get("/users?q=a")!.resolve(json([{ name: "古い結果" }])));
    await new Promise((r) => setTimeout(r, 20));
    expect(result.current).toEqual({ status: "success", data: ["新しい結果"] });
  });
});
