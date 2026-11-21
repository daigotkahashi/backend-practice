// tsc だけが読むファイル。@ts-expect-error の次の行は「エラーになるべき」行
import type { User } from "../../shared/users";
import type { NewUser, UserId, UserPatch, UserSummary } from "./task";

declare const user: User;

export const id: UserId = 1;
// @ts-expect-error UserId は数値
export const badId: UserId = "1";

export const summary: UserSummary = { id: 1, name: "Leanne", email: "a@example.com" };
// @ts-expect-error UserSummary は phone を持たない
export const summaryWithPhone: UserSummary = { id: 1, name: "L", email: "e", phone: "000" };
// @ts-expect-error UserSummary に email は必須
export const summaryWithoutEmail: UserSummary = { id: 1, name: "L" };
export const nameOfSummary: string = summary.name;

export const emptyPatch: UserPatch = {};
export const namePatch: UserPatch = { name: "新しい名前" };
// @ts-expect-error id は変更できない
export const idPatch: UserPatch = { id: 2 };
// @ts-expect-error 型の違う値は入れられない
export const badPatch: UserPatch = { name: 1 };

const { id: _omit, ...rest } = user;
export const newUser: NewUser = rest;
// @ts-expect-error NewUser は id を持たない
export const newUserWithId: NewUser = { ...rest, id: 1 };
// @ts-expect-error NewUser では email が必須
export const newUserWithoutEmail: NewUser = { ...rest, email: undefined };
