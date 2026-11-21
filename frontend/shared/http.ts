// HTTP のステータスで失敗したことを表すエラー。status を持っているので、呼び出し側で分岐できる
export class HttpError extends Error {
  readonly status: number;
  constructor(status: number, message = `HTTP ${status}`) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}
