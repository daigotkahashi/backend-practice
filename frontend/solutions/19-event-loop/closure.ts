export type Counter = {
  increment: () => void;
  decrement: () => void;
  value: () => number;
};

export function createCounter(start = 0): Counter {
  let count = start;
  return {
    increment: () => {
      count++;
    },
    decrement: () => {
      count--;
    },
    value: () => count,
  };
}

export function once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  let called = false;
  let result: R;
  return (...args: A) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}

export function dedupe<R>(fn: (key: string) => Promise<R>): (key: string) => Promise<R> {
  const pending = new Map<string, Promise<R>>();
  return (key) => {
    const existing = pending.get(key);
    if (existing) return existing;
    const p = fn(key).finally(() => pending.delete(key));
    pending.set(key, p);
    return p;
  };
}
