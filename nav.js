// サイドバーと前後ページャーを全ページ共通で生成する
const CHAPTERS = [
  { file: "index.html",         num: "",   title: "ホーム（学習ロードマップ）", section: "はじめに" },
  { file: "ch01-backend.html",  num: "01", title: "バックエンドとは何か", section: "基礎知識" },
  { file: "ch02-go-setup.html", num: "02", title: "Goの環境構築", section: "Go入門" },
  { file: "ch03-go-basics.html",num: "03", title: "Goの文法基礎", section: "Go入門" },
  { file: "ch04-http.html",     num: "04", title: "GoでWebサーバーを作る", section: "Go入門" },
  { file: "ch05-mysql.html",    num: "05", title: "MySQL入門とCRUD", section: "データベース" },
  { file: "ch06-sql2.html",     num: "06", title: "SQL応用（JOIN・集計）", section: "データベース" },
  { file: "ch07-design.html",   num: "07", title: "DB設計と正規化", section: "データベース" },
  { file: "ch08-go-mysql.html", num: "08", title: "GoからMySQLに接続する", section: "実践" },
  { file: "ch09-rest-api.html", num: "09", title: "REST APIを作る（総合演習）", section: "実践" },
  { file: "ch10-deploy.html",   num: "10", title: "ビルドとデプロイ", section: "実践" },
];

(function () {
  const current = location.pathname.split("/").pop() || "index.html";

  // --- サイドバー ---
  let html = '<a class="logo" href="index.html">Go バックエンド入門<small>Go &amp; MySQL チュートリアル</small></a>';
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

  // --- 前後ページャー ---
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
