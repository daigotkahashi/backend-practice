// 学習用の部品: 中身が何回「描画（コミット）」されたかをバッジに出す。
// React DevTools の Profiler タブと同じ仕組み（<Profiler onRender>）を使っている。
//
// useRef + render中のカウントアップだと、開発時の StrictMode が描画を2回呼ぶので数が倍になる。
// Profiler の onRender は「実際に画面へ反映された回数」で呼ばれるので、その影響を受けない。

import { Profiler, useCallback, useRef, type ReactNode } from "react";

type Props = { id: string; label?: string; children: ReactNode };

export function RenderCount({ id, label = "", children }: Props) {
  const count = useRef(0);
  const badge = useRef<HTMLSpanElement>(null);

  // onRender の中で setState すると、それ自体が再描画を起こして無限ループになる。
  // なので数字は state ではなく、DOM に直接書く（学習用の裏技。普段の画面ではやらない）。
  const onRender = useCallback(() => {
    count.current += 1;
    if (badge.current) badge.current.textContent = `${label}描画 ${count.current}回`;
  }, [label]);

  return (
    <Profiler id={id} onRender={onRender}>
      <span ref={badge} className="render-badge" data-testid={`renders-${id}`} />
      {children}
    </Profiler>
  );
}
