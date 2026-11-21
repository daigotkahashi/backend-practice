export type Placement = "local" | "lifted" | "context" | "url" | "server";

// TODO: それぞれの場面に一番合う置き場所を書く（"local" は仮の値）
export const answers: Record<string, Placement> = {
  /** ドロップダウンメニューが開いているか */
  dropdownOpen: "local",
  /** 検索欄の文字と、その文字で絞り込んだ一覧（検索欄と一覧は兄弟の部品） */
  searchTextAndList: "local",
  /** ログイン中のユーザー（ヘッダー・マイページ・コメント欄など、あちこちで使う） */
  currentUser: "local",
  /** 商品一覧のページ番号と並び順（URL を送ったら同じ画面を開いてほしい） */
  pageAndSort: "local",
  /** サーバーから取ってきた商品一覧（複数の画面で使う。時間が経つと古くなる） */
  productsFromApi: "local",
  /** フォームの入力途中の値（送信するまで他の部品は知らなくていい） */
  formDraft: "local",
  /** ダークモードの設定（アプリ全体の見た目に効く） */
  colorTheme: "local",
};
