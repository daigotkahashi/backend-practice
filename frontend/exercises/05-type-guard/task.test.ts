import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { sampleUsers } from "../../shared/users";
import { isUser, parseUsers, ParseError } from "./task";

const user = sampleUsers[0]!;

describe("isUser", () => {
  it("正しい形なら true", () => {
    expect(isUser(user)).toBe(true);
  });

  it.each([
    ["null", null],
    ["文字列", "Leanne"],
    ["配列", [user]],
    ["id が文字列", { ...user, id: "1" }],
    ["name がない", { ...user, name: undefined }],
    ["email が数値", { ...user, email: 1 }],
    ["company がない", { ...user, company: undefined }],
    ["company が null", { ...user, company: null }],
    ["company.name がない", { ...user, company: {} }],
  ])("%s なら false", (_label, value) => {
    expect(isUser(value)).toBe(false);
  });
});

describe("parseUsers", () => {
  it("User の配列ならそのまま返す", () => {
    expect(parseUsers(sampleUsers)).toBe(sampleUsers);
  });

  it("空配列は OK", () => {
    expect(parseUsers([])).toEqual([]);
  });

  it("配列でなければ ParseError", () => {
    expect(() => parseUsers({ users: sampleUsers })).toThrow(ParseError);
    expect(() => parseUsers({ users: sampleUsers })).toThrow("配列ではありません");
  });

  it("何件目が違うかを、1から数えて伝える", () => {
    const data = [user, { id: 2, name: "壊れたデータ" }, user];
    expect(() => parseUsers(data)).toThrow("2件目が User の形ではありません");
  });
});

describe("書き方のルール", () => {
  const source = readFileSync(new URL("./task.ts", import.meta.url), "utf8")
    .replace(/\/\/.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//g, "");

  it("any を使っていない", () => {
    expect(source).not.toMatch(/\bany\b/);
  });

  it("as User で型を決めつけていない", () => {
    expect(source).not.toMatch(/\bas\s+User/);
  });
});
