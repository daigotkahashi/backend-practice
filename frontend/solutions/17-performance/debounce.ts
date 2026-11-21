export type Debounced<A extends unknown[]> = ((...args: A) => void) & { cancel: () => void };

export function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number): Debounced<A> {
  let id: ReturnType<typeof setTimeout> | undefined;
  const debounced = (...args: A) => {
    clearTimeout(id);
    id = setTimeout(() => {
      id = undefined;
      fn(...args);
    }, ms);
  };
  return Object.assign(debounced, {
    cancel: () => {
      clearTimeout(id);
      id = undefined;
    },
  });
}
