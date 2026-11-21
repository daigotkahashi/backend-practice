import { describe, expect, it } from "vitest";
import { sampleUsers } from "../../shared/users";
import { applyPatch, indexById, toSummary } from "./task";

const user = sampleUsers[0]!;

describe("toSummary", () => {
  it("id / name / email だけを持つ", () => {
    expect(toSummary(user)).toStrictEqual({ id: user.id, name: user.name, email: user.email });
  });
});

describe("applyPatch", () => {
  it("patch のフィールドだけ変わる", () => {
    const updated = applyPatch(user, { name: "新しい名前" });
    expect(updated.name).toBe("新しい名前");
    expect(updated.email).toBe(user.email);
    expect(updated.id).toBe(user.id);
  });

  it("新しいオブジェクトを返し、元は書き換えない", () => {
    const frozen = Object.freeze({ ...user });
    const updated = applyPatch(frozen, { email: "new@example.com" });
    expect(updated).not.toBe(frozen);
    expect(frozen.email).toBe(user.email);
  });

  it("空の patch なら中身は同じ", () => {
    expect(applyPatch(user, {})).toEqual(user);
  });
});

describe("indexById", () => {
  it("id から User を引ける Map を作る", () => {
    const map = indexById(sampleUsers);
    expect(map).toBeInstanceOf(Map);
    expect(map.size).toBe(sampleUsers.length);
    expect(map.get(2)?.name).toBe("Ervin Howell");
    expect(map.get(999)).toBeUndefined();
  });
});
