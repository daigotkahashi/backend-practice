export const answers = {
  // 同期: A, D → マイクロタスク: C → タスク: B
  snippet1: ["A", "D", "C", "B"],
  // 同期: 3, 1（await まで同期）, 4 → マイクロタスク: 2
  snippet2: ["3", "1", "4", "2"],
  // 同期: executor, sync → マイクロ: m1, m2 → タスク t1 → その中のマイクロ m-in-t1 → タスク t2
  snippet3: ["executor", "sync", "m1", "m2", "t1", "m-in-t1", "t2"],
};
