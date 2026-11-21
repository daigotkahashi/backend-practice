import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { answers } from "./placement";

// 答えはハッシュにしてある（テストを読んでも答えが分からないように）。外れたら hints.md を読む
const expected: Record<string, string> = {
  "dropdownOpen": "01a3d21402eb201b",
  "searchTextAndList": "10bc40a73ed0fdc2",
  "currentUser": "b3cf5b54dcf7911f",
  "pageAndSort": "cf398d66ea28b388",
  "productsFromApi": "5a8554d370ab47cc",
  "formDraft": "1066ca0ea2791ac9",
  "colorTheme": "a4c0775fcba3c8c7"
};

const hash = (s: string) => createHash("sha256").update(s).digest("hex").slice(0, 16);

describe("置き場所クイズ", () => {
  for (const key of Object.keys(expected)) {
    it(key, () => {
      expect(hash(`${key}:${answers[key]}`), `${key} の答え "${answers[key]}" は違います`).toBe(expected[key]);
    });
  }
});
