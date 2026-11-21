import { renderToString } from "react-dom/server";
import type { User } from "../../shared/users";
import { UserPage } from "./UserPage";

/** HTML の本文・属性に入れる文字を無害にする（& < > " を文字参照に） */
export function escapeHtml(text: string): string {
  // TODO
  throw new Error("TODO: escapeHtml を実装する");
}

/** <script> の中に JSON を埋め込んでも抜け出せないようにする */
export function serializeForScript(data: unknown): string {
  // TODO: JSON.stringify して、< を < に置き換える
  throw new Error("TODO: serializeForScript を実装する");
}

export function buildUserPage(users: User[]): string {
  // TODO: renderToString(<UserPage users={users} />) を使う
  void renderToString;
  void UserPage;
  throw new Error("TODO: buildUserPage を実装する");
}
