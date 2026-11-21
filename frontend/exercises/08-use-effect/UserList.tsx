import { errorMessage, getUsers } from "../../shared/api";

export function UserList() {
  // TODO:
  // 1. 状態を useState で持つ（課題06のユニオン型の考え方を使う。shared/fetch-state.ts にも同じ型がある）
  // 2. useEffect の中で AbortController を作り、getUsers(controller.signal) を呼ぶ
  // 3. 片付け関数で controller.abort()
  // 4. 状態ごとに描き分ける
  void getUsers;
  void errorMessage;
  return <p>TODO: UserList を実装する</p>;
}
