// JSONPlaceholder の GET /users が返す1件分。
// 実際のレスポンス（https://jsonplaceholder.typicode.com/users/1）を見て書いた。
// 画面で使わないフィールドも型には書いておく。「APIが何を返すか」の記録になるから。

export type Geo = {
  lat: string; // 数値に見えるが文字列で返ってくる。JSONを見ずに number と書くと嘘の型になる
  lng: string;
};

export type Address = {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
};

export type Company = {
  name: string;
  catchPhrase: string;
  bs: string;
};

export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
};

// ---------------------------------------------------------------------------
// 型はコンパイル時にしか存在しない。
// `await res.json() as User[]` と書いても、サーバーが違う形を返したら実行時は素通りする。
// だから JSON はまず unknown で受け取り、「本当に User か」を実行時に確かめてから User として扱う。
// （実務では zod / valibot などのライブラリでこの関数を自動生成することが多い）
// ---------------------------------------------------------------------------

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

// 画面で使うフィールドだけ確かめる。全部を手で検証するのは現実的でないので、
// 「壊れていたら画面が落ちる所」を優先する。
export function isUser(value: unknown): value is User {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    typeof value.name === "string" &&
    typeof value.email === "string" &&
    isRecord(value.company) &&
    typeof value.company.name === "string"
  );
}

// 画面の状態。boolean を3つ並べる（isLoading, isError, data）と
// 「ローディング中なのにエラーもある」というありえない組み合わせが作れてしまう。
// status で分けたユニオン型にすると、ありえない状態は型エラーになる。
export type UsersState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; users: User[] };
