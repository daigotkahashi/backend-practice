// 読むだけのファイル。各関数は、log に記録した順番を返す

export async function snippet1(): Promise<string[]> {
  const log: string[] = [];
  log.push("A");
  setTimeout(() => log.push("B"), 0);
  Promise.resolve().then(() => log.push("C"));
  log.push("D");
  await new Promise((r) => setTimeout(r, 10));
  return log;
}

export async function snippet2(): Promise<string[]> {
  const log: string[] = [];
  async function task() {
    log.push("1");
    await null;
    log.push("2");
  }
  log.push("3");
  void task();
  log.push("4");
  await new Promise((r) => setTimeout(r, 10));
  return log;
}

export async function snippet3(): Promise<string[]> {
  const log: string[] = [];
  setTimeout(() => {
    log.push("t1");
    Promise.resolve().then(() => log.push("m-in-t1"));
  }, 0);
  setTimeout(() => log.push("t2"), 0);
  queueMicrotask(() => log.push("m1"));
  new Promise<void>((resolve) => {
    log.push("executor");
    resolve();
  }).then(() => log.push("m2"));
  log.push("sync");
  await new Promise((r) => setTimeout(r, 10));
  return log;
}
