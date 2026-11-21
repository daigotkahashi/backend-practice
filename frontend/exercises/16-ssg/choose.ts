export type RenderMode = "SSG" | "ISR" | "SSR" | "CSR";

export type PageRequirements = {
  /** 検索結果や SNS のプレビューに中身を出したいか */
  seo: boolean;
  /** ログインした人ごとに中身が違うか */
  personalized: boolean;
  /** 中身が変わる頻度（1日あたりの回数。0 ならビルド時から変わらない） */
  updatesPerDay: number;
};

/**
 * ルール（上から順に判定）:
 * 1. 人ごとに違い、SEO も要らない（管理画面・マイページ）→ CSR
 *    サーバーで作っても使い回せず、検索にも載せないので、ブラウザで作れば十分
 * 2. 人ごとに違い、SEO が要る → SSR（リクエストのたびにサーバーで作る）
 * 3. 誰が見ても同じで、変わらない（updatesPerDay が 0）→ SSG（ビルド時に1回作る）
 * 4. 誰が見ても同じで、1日に 1440 回（1分に1回）以上変わる → SSR
 * 5. それ以外（誰が見ても同じで、ときどき変わる）→ ISR（作った HTML を使い回し、一定時間ごとに作り直す）
 */
export function chooseRenderMode(page: PageRequirements): RenderMode {
  // TODO
  void page;
  throw new Error("TODO: chooseRenderMode を実装する");
}
