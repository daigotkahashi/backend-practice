// STEP2: 「データを取ってくる」ロジックだけを取り出したカスタムフック。
//
// Gemini の指示にある Container / Presentational パターンは、フック登場前（2015年頃）の分け方。
// 提唱者の Dan Abramov 自身が「今はフックで同じことができるので、この分け方を強制しなくていい」と
// 追記している。現在の主流は「ロジック = カスタムフック」「見た目 = 普通のコンポーネント」。
// このフォルダでは両方を並べている:
//   useUsers.ts          … ロジック（今の主流の置き場所）
//   UserListContainer.tsx … フックを呼んで View に渡すだけの薄い Container
//   UserListView.tsx      … props だけで描画する Presentational

import { useEffect, useState } from "react";
import { fetchUsers, toMessage } from "../api/users";
import type { UsersState } from "../types/user";

export function useUsers(): UsersState {
  const [state, setState] = useState<UsersState>({ status: "loading" });

  // 中身は STEP1 の useEffect と同じ。場所が変わっただけ。
  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const users = await fetchUsers(controller.signal);
        setState({ status: "success", users });
      } catch (error) {
        if (controller.signal.aborted) return;
        setState({ status: "error", message: toMessage(error) });
      }
    })();
    return () => controller.abort();
  }, []);

  return state;
}

// 実務メモ: 取得・キャッシュ・再取得・重複排除まで自前で書くのは大変なので、
// 現場では TanStack Query（useQuery）や Next.js のサーバー側取得を使うことが多い。
// ただし中で起きていることはこのファイルと同じなので、一度は手で書いておく価値がある。
