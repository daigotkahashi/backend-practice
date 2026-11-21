import { renderToString } from "react-dom/server";
import type { User } from "../../shared/users";
import { UserPage } from "./UserPage";

export function escapeHtml(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

export function serializeForScript(data: unknown): string {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}

export function buildUserPage(users: User[]): string {
  const body = renderToString(<UserPage users={users} />);
  const title = `ユーザー一覧（${users.length}人）`;
  const description = users.slice(0, 3).map((u) => u.name).join("、");
  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
</head>
<body>
<div id="root">${body}</div>
<script id="__DATA__" type="application/json">${serializeForScript(users)}</script>
</body>
</html>`;
}
