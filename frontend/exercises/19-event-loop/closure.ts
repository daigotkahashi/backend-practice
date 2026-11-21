export type Counter = {
  increment: () => void;
  decrement: () => void;
  value: () => number;
};

export function createCounter(start = 0): Counter {
  // TODO
  void start;
  throw new Error("TODO: createCounter を実装する");
}

export function once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  // TODO
  void fn;
  throw new Error("TODO: once を実装する");
}

export function dedupe<R>(fn: (key: string) => Promise<R>): (key: string) => Promise<R> {
  // TODO: 実行中の Promise を Map<string, Promise<R>> で覚えておく
  void fn;
  throw new Error("TODO: dedupe を実装する");
}
