// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TagInput } from "./TagInput";

// TODO: it.todo を本物のテストに書き換える。
// 例（1本目だけ書いてある）:
describe("TagInput", () => {
  it("ラベル「タグ」で入力欄を見つけられる", () => {
    render(<TagInput />);
    expect(screen.getByLabelText("タグ")).toBeInTheDocument();
  });

  it.todo("Enter でタグを追加し、入力欄を空にする");
  it.todo("前後の空白を取り除いて追加する");
  it.todo("空白だけなら追加しない");
  it.todo("大文字小文字が違っても重複なら追加せず、alert で伝える");
  it.todo("削除ボタンで、そのタグだけ消える");
  it.todo("max 個になったら入力欄を止めて、上限を伝える");
  it.todo("タグが変わるたびに onChange を呼ぶ");
});

// 未使用の警告を出さないため（書き始めたら消してよい）
void userEvent;
void vi;
