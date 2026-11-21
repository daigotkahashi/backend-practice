// 課題の一覧。kind:
//   unit        … 書きかけのコードを完成させ、用意されたテストを通す
//   write-tests … テストを自分で書く。わざと壊した版（ミュータント）を全部見破れたら合格
//   e2e         … Playwright のテストを自分で書く。採点方法は write-tests と同じ
export const exercises = [
  { id: "01", dir: "01-promise", title: "Promise と待ち時間", rank: "S", kind: "unit" },
  { id: "02", dir: "02-fetch", title: "fetch の失敗を正しく扱う", rank: "S", kind: "unit" },
  { id: "03", dir: "03-parallel", title: "直列・並列・一部失敗", rank: "S", kind: "unit" },
  { id: "04", dir: "04-retry-abort", title: "リトライと中断", rank: "S", kind: "unit" },
  { id: "05", dir: "05-type-guard", title: "unknown から型を確かめる", rank: "S", kind: "unit" },
  { id: "06", dir: "06-union-state", title: "状態をユニオン型にする", rank: "S", kind: "unit" },
  { id: "07", dir: "07-utility-types", title: "Pick / Omit / Partial", rank: "S", kind: "unit" },
  { id: "08", dir: "08-use-effect", title: "useEffect でデータ取得", rank: "S", kind: "unit" },
  { id: "09", dir: "09-custom-hook", title: "カスタムフックと競合状態", rank: "S", kind: "unit" },
  { id: "10", dir: "10-context", title: "状態の置き場所と Context", rank: "S", kind: "unit" },
  { id: "11", dir: "11-form", title: "伝わるフォーム（a11y）", rank: "A", kind: "unit" },
  { id: "12", dir: "12-split", title: "見た目の部品を切り出す", rank: "A", kind: "unit" },
  { id: "13", dir: "13-memo", title: "memo / useCallback / useMemo", rank: "A", kind: "unit" },
  { id: "14", dir: "14-testing-library", title: "テストを自分で書く", rank: "A", kind: "write-tests" },
  { id: "15", dir: "15-playwright", title: "Playwright で E2E を書く", rank: "A", kind: "e2e" },
  { id: "16", dir: "16-ssg", title: "サーバーで HTML を作る", rank: "B", kind: "unit" },
  { id: "17", dir: "17-performance", title: "debounce と遅延読み込み", rank: "B", kind: "unit" },
  { id: "18", dir: "18-xss", title: "XSS を防ぐ", rank: "C", kind: "unit" },
  { id: "19", dir: "19-event-loop", title: "イベントループとクロージャ", rank: "C", kind: "unit" },
];

export function findExercise(arg) {
  const id = String(arg).padStart(2, "0");
  return exercises.find((e) => e.id === id || e.dir === arg);
}
