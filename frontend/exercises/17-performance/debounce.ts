export type Debounced<A extends unknown[]> = ((...args: A) => void) & { cancel: () => void };

export function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number): Debounced<A> {
  // TODO: setTimeout の id をクロージャで覚えておく
  void fn;
  void ms;
  throw new Error("TODO: debounce を実装する");
}
