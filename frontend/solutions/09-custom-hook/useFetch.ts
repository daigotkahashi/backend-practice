import { useEffect, useRef, useState } from "react";
import type { FetchState } from "../../shared/fetch-state";

export function useFetch<T>(url: string | null, parse: (data: unknown) => T): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>(url === null ? { status: "idle" } : { status: "loading" });

  // 最新の parse を覚えておく。依存配列に parse を入れないための仕組み
  const parseRef = useRef(parse);
  useEffect(() => {
    parseRef.current = parse;
  });

  useEffect(() => {
    if (url === null) {
      setState({ status: "idle" });
      return;
    }
    const controller = new AbortController();
    const { signal } = controller;
    setState({ status: "loading" });

    (async () => {
      try {
        const res = await fetch(url, { signal });
        if (signal.aborted) return;
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json: unknown = await res.json();
        if (signal.aborted) return;
        setState({ status: "success", data: parseRef.current(json) });
      } catch (error) {
        if (signal.aborted) return;
        setState({ status: "error", error: error instanceof Error ? error.message : "不明なエラー" });
      }
    })();

    return () => controller.abort();
  }, [url]);

  return state;
}
