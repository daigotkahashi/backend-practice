#!/usr/bin/env node
// 使い方:
//   npm run status            … 全課題の進み具合
//   npm run check 03          … 課題03を採点（詳しい結果つき）
//   npm run check -- --solution all   … 模範解答が全部合格するか確かめる（教材のメンテ用）
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { exercises, findExercise } from "./exercises.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const bin = (name) => join(root, "node_modules", ".bin", name);
const c = {
  green: (s) => `\x1b[32m${s}\x1b[0m`,
  red: (s) => `\x1b[31m${s}\x1b[0m`,
  dim: (s) => `\x1b[2m${s}\x1b[0m`,
  bold: (s) => `\x1b[1m${s}\x1b[0m`,
};

function run(cmd, args, { verbose, env } = {}) {
  const r = spawnSync(cmd, args, {
    cwd: root,
    stdio: "pipe",
    encoding: "utf8",
    env: { ...process.env, FORCE_COLOR: verbose ? "1" : "0", ...env },
  });
  const out = (r.stdout ?? "") + (r.stderr ?? "");
  if (verbose) process.stdout.write(out);
  return { ok: r.status === 0, out };
}

// 練習用の作業場所 tmp-check/ に、課題フォルダを丸ごとコピーして別の版を上書きする
function stage(name, baseDir, overlayDir, overlayInto = "") {
  const dest = join(root, "tmp-check", name);
  rmSync(dest, { recursive: true, force: true });
  mkdirSync(join(root, "tmp-check"), { recursive: true });
  cpSync(baseDir, dest, { recursive: true });
  if (overlayDir) {
    for (const f of readdirSync(overlayDir).filter((f) => f !== "description.txt")) {
      cpSync(join(overlayDir, f), join(dest, overlayInto, f), { recursive: true });
    }
  }
  return dest;
}

function vitest(dir, verbose) {
  const args = ["run", relative(root, dir)];
  if (!verbose) args.push("--reporter=dot");
  return run(bin("vitest"), args, { verbose });
}

function vitestCount(dir) {
  const out = join(root, "tmp-check", `report-${Date.now()}.json`);
  mkdirSync(join(root, "tmp-check"), { recursive: true });
  run(bin("vitest"), ["run", relative(root, dir), "--reporter=json", `--outputFile=${out}`]);
  try {
    const r = JSON.parse(readFileSync(out, "utf8"));
    rmSync(out, { force: true });
    return { passed: r.numPassedTests, total: r.numTotalTests, ok: r.success && r.numPassedTests > 0 };
  } catch {
    return { passed: 0, total: 0, ok: false };
  }
}

function tsc(dir, verbose) {
  const config = join(dir, "tsconfig.json");
  if (!existsSync(config)) return { ok: true, out: "" };
  return run(bin("tsc"), ["-p", relative(root, config)], { verbose });
}

function playwright(dir, verbose, appPath) {
  const specs = readdirSync(dir).filter((f) => f.endsWith(".spec.ts")).map((f) => relative(root, join(dir, f)));
  const env = appPath ? { E2E_APP_PATH: appPath } : {};
  return run(bin("playwright"), ["test", ...specs], { verbose, env });
}

function mutants(ex) {
  const base = join(root, "checker", "mutants", ex.dir);
  if (!existsSync(base)) return [];
  return readdirSync(base)
    .filter((m) => existsSync(join(base, m, "description.txt")))
    .map((m) => ({ name: m, dir: join(base, m), description: readFileSync(join(base, m, "description.txt"), "utf8").trim() }));
}

// 1課題を採点する。dir は採点対象のフォルダ（通常は exercises/xx、模範解答の確認時は tmp-check/xx-solution）
function grade(ex, dir, verbose) {
  const log = (s) => verbose && console.log(s);
  const results = [];

  if (ex.kind === "unit") {
    log(c.bold("\n▶ テスト"));
    results.push(["テスト", vitest(dir, verbose)]);
    log(c.bold("\n▶ 型チェック（tsc）"));
    const t = tsc(dir, verbose);
    if (verbose && t.ok) console.log(c.green("  型エラーなし"));
    results.push(["型チェック", t]);
  } else {
    // 自分で書いたテストが、正しい実装に対して通ること
    log(c.bold("\n▶ あなたのテストを、正しい実装に対して実行"));
    const own = ex.kind === "e2e" ? playwright(dir, verbose) : vitest(dir, verbose);
    results.push(["正しい実装で通る", own]);
    const hasTests = ex.kind === "write-tests" ? vitestCount(dir).passed > 0 : /\d+ passed/.test(own.out);
    results.push(["テストが1件以上ある", { ok: hasTests, out: "" }]);
    results.push(["型チェック", tsc(dir, false)]);

    // わざと壊した実装（ミュータント）に対して、テストが落ちること
    if (own.ok && hasTests) {
      log(c.bold("\n▶ わざと壊した実装に対して実行（落ちれば見破れている）"));
      for (const m of mutants(ex)) {
        let caught;
        if (ex.kind === "e2e") {
          // アプリだけ壊した版に差し替える。テスト（spec）はあなたのものをそのまま使う
          const staged = stage(`${ex.dir}-${m.name}`, dir, m.dir, "app");
          const r = playwright(dir, false, `/${relative(root, staged)}/app/`);
          caught = !r.ok;
        } else {
          const staged = stage(`${ex.dir}-${m.name}`, dir, m.dir);
          caught = !vitest(staged, false).ok;
        }
        log(`  ${caught ? c.green("見破った") : c.red("見逃した")}  ${m.description}`);
        results.push([`壊れ方: ${m.description}`, { ok: caught, out: "" }]);
      }
    }
  }
  return results;
}

function printSummary(ex, results) {
  const ok = results.every(([, r]) => r.ok);
  console.log(`\n${ok ? c.green("✔ 合格") : c.red("✘ まだ")}  ${ex.id} ${ex.title}`);
  for (const [label, r] of results) console.log(`   ${r.ok ? c.green("○") : c.red("×")} ${label}`);
  if (!ok) console.log(c.dim(`\n   詰まったら: npm run hint ${ex.id}`));
  return ok;
}

function displayWidth(text) {
  let w = 0;
  for (const ch of text) w += ch.charCodeAt(0) < 0x100 ? 1 : 2;
  return w;
}

function pad(text, width) {
  return text + " ".repeat(Math.max(0, width - displayWidth(text)));
}

// 全課題のテストを1回の vitest でまとめて流し、フォルダごとに集計する
function countAll() {
  mkdirSync(join(root, "tmp-check"), { recursive: true });
  const out = join(root, "tmp-check", "report-all.json");
  run(bin("vitest"), ["run", "exercises", "--reporter=json", `--outputFile=${out}`]);
  const counts = {};
  try {
    for (const file of JSON.parse(readFileSync(out, "utf8")).testResults) {
      const dir = relative(join(root, "exercises"), file.name).split(/[\\/]/)[0];
      const c = (counts[dir] ??= { passed: 0, total: 0 });
      // 読み込みで落ちたファイルは assertionResults が空になるので、最低1件の失敗として数える
      const results = file.assertionResults.filter((a) => a.status !== "todo" && a.status !== "skipped");
      c.total += Math.max(results.length, file.status === "failed" ? 1 : 0);
      c.passed += results.filter((a) => a.status === "passed").length;
    }
  } catch {}
  rmSync(out, { force: true });
  return counts;
}

function status() {
  console.log(c.bold("\nフロントエンド・ドリル 進み具合\n"));
  const counts = countAll();
  let next = null;
  for (const ex of exercises) {
    const dir = join(root, "exercises", ex.dir);
    const label = pad(`${ex.id} [${ex.rank}] ${ex.title}`, 42);
    if (ex.kind === "unit") {
      const n = counts[ex.dir] ?? { passed: 0, total: 0 };
      const typed = tsc(dir, false).ok;
      const done = n.total > 0 && n.passed === n.total && typed;
      if (!done && !next) next = ex;
      const detail = `${n.passed}/${n.total} テスト${typed ? "" : "・型エラーあり"}`;
      console.log(`${done ? c.green("✔") : "・"} ${label} ${c.dim(detail)}`);
    } else {
      if (!next) next = ex;
      console.log(`・ ${label} ${c.dim(`テストを自分で書く課題。npm run check ${ex.id} で採点`)}`);
    }
  }
  if (next) console.log(`\n次の課題: ${c.bold(`exercises/${next.dir}/README.md`)}  →  npm run check ${next.id}\n`);
  else console.log(c.green("\n全部合格です\n"));
}

const args = process.argv.slice(2);
const solutionMode = args[0] === "--solution";
const target = solutionMode ? args[1] : args[0];

if (!target) {
  status();
} else {
  const list = target === "all" ? exercises : [findExercise(target)];
  if (!list[0]) {
    console.error(`課題 "${target}" が見つかりません。npm run status で一覧を確認してください`);
    process.exit(1);
  }
  let allOk = true;
  for (const ex of list) {
    let dir = join(root, "exercises", ex.dir);
    if (solutionMode) dir = stage(`${ex.dir}-solution`, dir, join(root, "solutions", ex.dir));
    const verbose = list.length === 1;
    if (verbose) console.log(c.bold(`\n課題 ${ex.id}: ${ex.title}${solutionMode ? "（模範解答）" : ""}`));
    allOk = printSummary(ex, grade(ex, dir, verbose)) && allOk;
  }
  process.exit(allOk ? 0 : 1);
}
