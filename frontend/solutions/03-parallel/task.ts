export type Fetcher = (id: number) => Promise<string>;

export async function loadSequential(ids: number[], fetcher: Fetcher): Promise<string[]> {
  const names: string[] = [];
  for (const id of ids) {
    names.push(await fetcher(id));
  }
  return names;
}

export async function loadParallel(ids: number[], fetcher: Fetcher): Promise<string[]> {
  return Promise.all(ids.map((id) => fetcher(id)));
}

export async function loadSettled(
  ids: number[],
  fetcher: Fetcher,
): Promise<{ names: string[]; failedIds: number[] }> {
  const results = await Promise.allSettled(ids.map((id) => fetcher(id)));
  const names: string[] = [];
  const failedIds: number[] = [];
  results.forEach((r, i) => {
    if (r.status === "fulfilled") names.push(r.value);
    else failedIds.push(ids[i]!);
  });
  return { names, failedIds };
}
