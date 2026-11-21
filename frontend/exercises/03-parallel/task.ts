export type Fetcher = (id: number) => Promise<string>;

/** 1件ずつ順番に取る */
export async function loadSequential(ids: number[], fetcher: Fetcher): Promise<string[]> {
  // TODO
  throw new Error("TODO");
}

/** 全部同時に取る。1件でも失敗したら全体が失敗 */
export async function loadParallel(ids: number[], fetcher: Fetcher): Promise<string[]> {
  // TODO
  throw new Error("TODO");
}

/** 全部同時に取り、成功と失敗に分ける */
export async function loadSettled(
  ids: number[],
  fetcher: Fetcher,
): Promise<{ names: string[]; failedIds: number[] }> {
  // TODO
  throw new Error("TODO");
}
