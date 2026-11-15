const CHAPTERS = [
  { file: "index.html", num: "", title: "ホーム（スキルマップ）", section: "はじめに" },
  { file: "ch01-async.html", num: "01", title: "非同期処理", section: "優先度S 入場券" },
  { file: "ch02-types.html", num: "02", title: "TypeScriptの型", section: "優先度S 入場券" },
  { file: "ch03-state.html", num: "03", title: "状態の置き場所", section: "優先度S 入場券" },
  { file: "ch04-components.html", num: "04", title: "コンポーネントの粒度", section: "優先度A UI" },
  { file: "ch05-rerender.html", num: "05", title: "再レンダリング", section: "優先度A UI" },
  { file: "ch06-e2e.html", num: "06", title: "E2Eテスト", section: "優先度A UI" },
  { file: "ch07-render-modes.html", num: "07", title: "SSR / SSG / CSR / ISR", section: "優先度B 設計" },
  { file: "ch08-performance.html", num: "08", title: "パフォーマンス", section: "優先度B 設計" },
  { file: "ch09-ai-workflow.html", num: "09", title: "AIのワークフロー", section: "優先度B 設計" },
  { file: "ch10-security.html", num: "10", title: "Webセキュリティ", section: "優先度C 教養" },
  { file: "ch11-js-internals.html", num: "11", title: "JavaScriptの内側", section: "優先度C 教養" },
  { file: "ch12-bundler.html", num: "12", title: "ViteとWebpack", section: "優先度C 教養" },
];

(function () {
  const current = location.pathname.split("/").pop() || "index.html";
  let html = '<a class="logo" href="index.html">フロントエンド技能<small>動くデモで見返す教科書</small></a>';
  let lastSection = "";
  for (const ch of CHAPTERS) {
    if (ch.section !== lastSection) {
      html += `<div class="section">${ch.section}</div>`;
      lastSection = ch.section;
    }
    const active = ch.file === current ? " active" : "";
    const num = ch.num ? `<span class="num">${ch.num}</span>` : `<span class="num">&#8962;</span>`;
    html += `<a class="ch${active}" href="${ch.file}">${num}${ch.title}</a>`;
  }
  const sidebar = document.getElementById("sidebar");
  if (sidebar) sidebar.innerHTML = html;

  const idx = CHAPTERS.findIndex((c) => c.file === current);
  const pager = document.getElementById("pager");
  if (pager && idx >= 0) {
    const prev = CHAPTERS[idx - 1];
    const next = CHAPTERS[idx + 1];
    pager.innerHTML =
      (prev ? `<a class="prev" href="${prev.file}"><small>&larr; 前へ</small>${prev.title}</a>` : "<span></span>") +
      (next ? `<a class="next" href="${next.file}"><small>次へ &rarr;</small>${next.title}</a>` : "<span></span>");
  }
})();
