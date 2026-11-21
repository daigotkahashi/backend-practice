#!/usr/bin/env node
// npm run hint 03 … 課題03のヒントを1段ずつ出す（呼ぶたびに次の段）
// npm run hint 03 reset … 最初から
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { findExercise } from "./exercises.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const [arg, sub] = process.argv.slice(2);
const ex = arg && findExercise(arg);
if (!ex) {
  console.error("使い方: npm run hint 03");
  process.exit(1);
}

const file = join(root, "exercises", ex.dir, "hints.md");
const sections = readFileSync(file, "utf8").split(/^## /m).slice(1).map((s) => "## " + s.trim());
const store = join(root, ".hints.json");
const seen = existsSync(store) ? JSON.parse(readFileSync(store, "utf8")) : {};
if (sub === "reset") seen[ex.id] = 0;
else seen[ex.id] = Math.min((seen[ex.id] ?? 0) + 1, sections.length);
writeFileSync(store, JSON.stringify(seen, null, 2));

const n = seen[ex.id];
if (n === 0) {
  console.log("ヒントの表示をリセットしました");
} else {
  console.log(`\n課題 ${ex.id}: ${ex.title}  ヒント ${n}/${sections.length}\n`);
  console.log(sections.slice(0, n).join("\n\n"));
  console.log(
    n < sections.length
      ? `\n（次のヒント: もう一度 npm run hint ${ex.id}）`
      : `\n（これ以上はありません。模範解答: solutions/${ex.dir}/）`,
  );
}
