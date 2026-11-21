export type Comment = {
  author: string;
  website: string;
  body: string;
};

const ALLOWED = new Set(["http:", "https:", "mailto:"]);

export function safeUrl(url: string): string | null {
  try {
    return ALLOWED.has(new URL(url).protocol) ? url : null;
  } catch {
    return null;
  }
}

export function CommentView({ comment }: { comment: Comment }) {
  const href = safeUrl(comment.website);
  return (
    <article>
      <header>{href ? <a href={href}>{comment.author}</a> : <span>{comment.author}</span>}</header>
      <p style={{ whiteSpace: "pre-wrap" }}>{comment.body}</p>
    </article>
  );
}
