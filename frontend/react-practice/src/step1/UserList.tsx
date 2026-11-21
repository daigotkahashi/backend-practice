// STEP1: 1つのコンポーネントの中で「取得・ローディング・エラー・表示」を全部やる版。
// 分割する前の素の形を、まずここで理解する。STEP2 はこれを分けるだけ。

import { useEffect, useState } from "react";
import { fetchUsers, toMessage } from "../api/users";
import type { UsersState } from "../types/user";

export function UserList() {
  // 初期値は loading。最初の描画の時点ではまだデータがないから。
  const [state, setState] = useState<UsersState>({ status: "loading" });

  useEffect(() => {
    // useEffect に渡す関数自体は async にできない（戻り値は片付け関数でなければならない）。
    // なので中で async 関数を作って呼ぶ。
    const controller = new AbortController();

    async function load() {
      setState({ status: "loading" });
      try {
        const users = await fetchUsers(controller.signal);
        // ↑ await の間、画面は止まらない。この行より下は、レスポンスが来てから動く
        setState({ status: "success", users });
      } catch (error) {
        // 画面を離れて中断した場合は、もう描画先がないので何もしない
        if (controller.signal.aborted) return;
        setState({ status: "error", message: toMessage(error) });
      }
    }

    void load();

    // 片付け関数。コンポーネントが消える時（や、開発中の StrictMode で2回実行される時）に呼ばれる。
    // これがないと、古いリクエストの結果が後から届いて新しい画面を上書きする（レースコンディション）。
    return () => controller.abort();
  }, []); // [] = 最初に画面に出た時だけ実行

  // status で分岐すると、各ブロックの中では state の型が絞り込まれる。
  // 例えば success の中でだけ state.users に触れる。loading の中で触ると型エラー。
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

  return (
    <ul className="user-list" aria-label="ユーザー一覧">
      {state.users.map((user) => (
        // key は配列の位置ではなく、データの id。並び替えや削除で別人と取り違えないため
        <li key={user.id} className="user-card">
          <strong>{user.name}</strong>
          <span>{user.email}</span>
          <small>{user.company.name}</small>
        </li>
      ))}
    </ul>
  );
}
