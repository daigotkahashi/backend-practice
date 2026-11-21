import { HttpError } from "../../shared/http";

export type RetryOptions = {
  /** 合計で何回試すか（1なら、やり直しなし） */
  times: number;
  /** 失敗してから次に試すまでの待ち時間 */
  delayMs: number;
  signal?: AbortSignal;
};

/** 中断できる sleep。課題01の sleep に「中断されたら reason で失敗する」を足したもの */
export function abortableSleep(ms: number, signal?: AbortSignal): Promise<void> {
  // TODO
  throw new Error("TODO: abortableSleep を実装する");
}

export async function retry<T>(fn: (attempt: number) => Promise<T>, options: RetryOptions): Promise<T> {
  // TODO
  void HttpError;
  throw new Error("TODO: retry を実装する");
}
