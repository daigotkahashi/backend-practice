import { CommentView } from "./CommentView";

export default function Preview() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <CommentView comment={{ author: "ふつうの人", website: "https://example.com", body: "こんにちは\n2行目です" }} />
      <CommentView comment={{ author: "悪い人（名前を押すと…）", website: "javascript:alert('XSS: リンクから')", body: "<img src=x onerror=\"alert('XSS: 本文から')\">画像に見せかけた攻撃" }} />
    </div>
  );
}
