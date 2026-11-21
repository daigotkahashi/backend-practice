import type { FetchState } from "../../shared/fetch-state";

export function useFetch<T>(url: string | null, parse: (data: unknown) => T): FetchState<T> {
  // TODO
  void url;
  void parse;
  return { status: "idle" };
}
