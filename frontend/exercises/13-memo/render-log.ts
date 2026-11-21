// 描画回数の記録（学習用）。テストと preview が読む
const counts = new Map<string, number>();

export function recordRender(name: string) {
  counts.set(name, (counts.get(name) ?? 0) + 1);
}

export function renderCount(name: string): number {
  return counts.get(name) ?? 0;
}

export function resetRenderLog() {
  counts.clear();
}
