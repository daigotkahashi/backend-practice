import { lazy, Suspense, useState } from "react";

// ここでは読み込まない。HeavyChart が初めて描画される時に import() が走る
const HeavyChart = lazy(() => import("./HeavyChart"));

export function ChartPanel() {
  const [show, setShow] = useState(false);
  return (
    <section>
      <button onClick={() => setShow(true)} disabled={show}>
        グラフを表示
      </button>
      {show && (
        <Suspense fallback={<p>グラフを読み込み中…</p>}>
          <HeavyChart />
        </Suspense>
      )}
    </section>
  );
}
