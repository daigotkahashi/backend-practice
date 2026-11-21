import { Component, lazy, Suspense, useEffect, useMemo, useState, type ComponentType, type ReactNode } from "react";
import { Markdown } from "./markdown";

const readmes = import.meta.glob<string>("../exercises/*/README.md", { query: "?raw", import: "default", eager: true });
const previews = import.meta.glob<{ default: ComponentType }>("../exercises/*/preview.tsx");

type Entry = { id: string; dir: string; title: string; rank: string; readme: string; preview?: () => Promise<{ default: ComponentType }> };

const entries: Entry[] = Object.entries(readmes)
  .map(([path, readme]) => {
    const dir = path.split("/")[2]!;
    const first = readme.split("\n")[0]!.replace(/^#\s*/, "");
    const m = first.match(/^(\d+)\s+(.*?)\s*\[([SABC])\]$/);
    return {
      id: m?.[1] ?? dir.slice(0, 2),
      dir,
      title: m?.[2] ?? first,
      rank: m?.[3] ?? "",
      readme: readme.split("\n").slice(1).join("\n"),
      preview: previews[`../exercises/${dir}/preview.tsx`],
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));

const rankLabel: Record<string, string> = {
  S: "S 非同期・型・React の土台",
  A: "A 部品設計とテスト",
  B: "B 技術選定の材料",
  C: "C 基礎教養",
};

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <p className="preview-error">
          まだ動きません: <code>{this.state.error.message}</code>
        </p>
      );
    }
    return this.props.children;
  }
}

function useHash() {
  const [hash, setHash] = useState(() => location.hash.slice(1));
  useEffect(() => {
    const on = () => setHash(location.hash.slice(1));
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  return hash;
}

function Home() {
  return (
    <article className="readme">
      <h1>フロントエンド・ドリル</h1>
      <p>
        左の課題を上から順に。各課題は「README を読む → ファイルの TODO を埋める → <code>npm run check 番号</code> で採点」の繰り返しです。
      </p>
      <pre>
        <code>{`npm run status       # 進み具合と、次にやる課題
npm run check 01     # 課題01を採点
npm run hint 01      # ヒントを1段ずつ`}</code>
      </pre>
      <p>React の課題は、このページで動きも見られます（課題を開くと下に「動作プレビュー」が出ます）。</p>
    </article>
  );
}

export function App() {
  const hash = useHash();
  const current = entries.find((e) => e.id === hash);
  const Preview = useMemo(() => (current?.preview ? lazy(current.preview) : null), [current]);

  let lastRank = "";
  return (
    <div className="layout">
      <nav aria-label="課題">
        <a className="brand" href="#">フロントエンド・ドリル</a>
        {entries.map((e) => {
          const heading = e.rank !== lastRank ? <p className="rank">{rankLabel[e.rank] ?? e.rank}</p> : null;
          lastRank = e.rank;
          return (
            <div key={e.id}>
              {heading}
              <a href={`#${e.id}`} aria-current={e.id === hash ? "page" : undefined}>
                <span className="num">{e.id}</span> {e.title}
              </a>
            </div>
          );
        })}
      </nav>
      <main>
        {current ? (
          <>
            <article className="readme">
              <p className="path">exercises/{current.dir}/</p>
              <h1>
                {current.id} {current.title}
              </h1>
              <Markdown source={current.readme} />
            </article>
            {Preview && (
              <section className="preview" aria-label="動作プレビュー">
                <h2>動作プレビュー</h2>
                <p className="note">あなたの書いたコードがそのまま動きます。保存すると即反映。</p>
                <div className="stage">
                  <Boundary key={current.id}>
                    <Suspense fallback={<p>読み込み中…</p>}>
                      <Preview />
                    </Suspense>
                  </Boundary>
                </div>
              </section>
            )}
            {current.dir === "15-playwright" && (
              <p>
                テスト対象のアプリ: <a href="/exercises/15-playwright/app/">/exercises/15-playwright/app/</a>
              </p>
            )}
          </>
        ) : (
          <Home />
        )}
      </main>
    </div>
  );
}
