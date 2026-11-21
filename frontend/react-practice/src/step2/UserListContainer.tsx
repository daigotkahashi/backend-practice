// Container: データとイベント処理を持ち、View に props として渡す。
// 見た目（class名、タグ構造）はここに書かない。

import { useCallback, useMemo, useState } from "react";
import { useUsers } from "./useUsers";
import { UserListView } from "./UserListView";
import { RenderCount } from "./RenderCount";

export function UserListContainer() {
  const state = useUsers();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [clicks, setClicks] = useState(0); // 一覧と無関係な state。再描画を起こす実験用
  const [stable, setStable] = useState(true); // useCallback の有無を切り替える実験用

  // useMemo: 「query か users が変わった時だけ計算し直す」。
  // これがないと、clicks が増えるたびに filter が走り、毎回「新しい配列」ができる。
  // 計算そのものは10件なら一瞬だが、新しい配列を props に渡すと受け取り側の memo が壊れる。
  // つまり useMemo の主な目的はここでは「速さ」より「同じ参照を保つこと」。
  const users = useMemo(() => {
    if (state.status !== "success") return [];
    const q = query.trim().toLowerCase();
    if (q === "") return state.users;
    return state.users.filter((u) => u.name.toLowerCase().includes(q));
  }, [state, query]);

  // useCallback: 関数を「同じもの」として持ち続ける。
  // setSelectedId は React が同一性を保証しているので、依存配列は空でいい。
  // 関数型の更新（prev => ...）にすると、selectedId を依存に入れずに済む＝作り直されない。
  const stableSelect = useCallback((id: number) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  // 比較用: 描画のたびに新しく作られる関数。中身は同じでも === では別物。
  const unstableSelect = (id: number) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <RenderCount id="container" label="Container 全体: ">
      <div className="toolbar">
        <label>
          名前で絞り込み
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="例: Leanne" />
        </label>
        <button type="button" onClick={() => setClicks((c) => c + 1)}>
          一覧と無関係な更新（{clicks}）
        </button>
        <label className="check">
          <input type="checkbox" checked={stable} onChange={(e) => setStable(e.target.checked)} />
          onSelect を useCallback で渡す
        </label>
      </div>
      <p className="hint">
        「無関係な更新」を押して、各カード右上の描画回数を見る。チェックを外すと、カード全部が数え直される。
      </p>
      <UserListView
        state={state}
        users={users}
        selectedId={selectedId}
        onSelect={stable ? stableSelect : unstableSelect}
      />
    </RenderCount>
  );
}

// 2025年以降の補足: React Compiler を入れると、useMemo / useCallback / memo 相当を
// ビルド時に自動で入れてくれる。新規プロジェクトでは手書きの最適化は減っていく。
// それでも「参照が変わると memo が壊れる」という仕組みを知らないと、
// Compiler が効かない書き方をした時や、既存コードを読む時に原因が分からない。
