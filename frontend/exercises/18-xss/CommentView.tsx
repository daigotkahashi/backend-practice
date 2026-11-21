export type Comment = {
  author: string;
  website: string; // 投稿者が入力した URL
  body: string; // 投稿者が入力した本文
};

export function safeUrl(url: string): string | null {
  // TODO: http / https / mailto だけ許可する
  return url;
}

// 穴が2つある。見た目を変えずに塞ぐ
export function CommentView({ comment }: { comment: Comment }) {
  return (
    <article>
      <header>
        <a href={comment.website}>{comment.author}</a>
      </header>
      <p dangerouslySetInnerHTML={{ __html: comment.body.replaceAll("\n", "<br>") }} />
    </article>
  );
}
