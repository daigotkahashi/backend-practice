// Presentational: props を受け取って描画するだけ。fetch も useState もない。
// だから Storybook に並べたり、別のAPIのデータで使い回したりできる。
// CSS が得意な人の強みが一番出るのはこの層。

import { memo } from "react";
import type { User, UsersState } from "../types/user";
import { RenderCount } from "./RenderCount";

type CardProps = {
  user: User;
  selected: boolean;
  onSelect: (id: number) => void;
};

// memo: 「前回と props が同じなら、この部品の描画を飛ばす」。
// 同じかどうかは props を1つずつ === で比べる（浅い比較）。
//   user     … 配列の中の同じオブジェクトなので、取り直さない限り ===
//   selected … boolean なので値で比べられる
//   onSelect … 関数。親が描画のたびに作り直すと毎回別物になり、memo が効かなくなる
//              → だから親側で useCallback して「同じ関数」を渡し続ける必要がある
//
// 10件程度なら memo しなくても体感は変わらない。効くのは
// 「件数が多い」「1件の描画が重い（グラフ、アニメーション）」「親が頻繁に更新される」時。
export const UserCard = memo(function UserCard({ user, selected, onSelect }: CardProps) {
  return (
    <li className={selected ? "user-card selected" : "user-card"}>
      <RenderCount id={`card-${user.id}`}>
        <button type="button" onClick={() => onSelect(user.id)} aria-pressed={selected}>
          <strong>{user.name}</strong>
          <span>{user.email}</span>
          <small>{user.company.name}</small>
        </button>
      </RenderCount>
    </li>
  );
});

type ViewProps = {
  state: UsersState;
  users: User[]; // 絞り込み済みの配列（state.users そのものではない）
  selectedId: number | null;
  onSelect: (id: number) => void;
};

export function UserListView({ state, users, selectedId, onSelect }: ViewProps) {
  if (state.status === "loading") {
    return (
      <p role="status" className="loading">
        読み込み中…
      </p>
    );
  }
  if (state.status === "error") {
    return (
      <p role="alert" className="error">
        {state.message}
      </p>
    );
  }
  if (users.length === 0) {
    return <p className="empty">該当するユーザーはいません</p>;
  }
  return (
    <ul className="user-list" aria-label="ユーザー一覧">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          selected={user.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </ul>
  );
}
