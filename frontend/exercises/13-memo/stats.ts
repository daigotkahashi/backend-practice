import type { User } from "../../shared/users";
import { recordRender } from "./render-log";

// 重い計算のつもり。呼ばれた回数を記録する
export function computeStats(users: User[]) {
  recordRender("computeStats");
  const companies = new Set(users.map((u) => u.company.name));
  return { total: users.length, companies: companies.size };
}
