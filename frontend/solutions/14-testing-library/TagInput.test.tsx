// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TagInput } from "./TagInput";

function setup(props: Parameters<typeof TagInput>[0] = {}) {
  const user = userEvent.setup();
  render(<TagInput {...props} />);
  const input = () => screen.getByLabelText("タグ");
  const tags = () => screen.queryAllByRole("listitem").map((li) => li.firstChild?.textContent);
  return { user, input, tags };
}

describe("TagInput", () => {
  it("ラベル「タグ」で入力欄を見つけられる", () => {
    setup();
    expect(screen.getByLabelText("タグ")).toBeInTheDocument();
  });

  it("Enter でタグを追加し、入力欄を空にする", async () => {
    const { user, input, tags } = setup();
    await user.type(input(), "react{Enter}");
    expect(tags()).toEqual(["react"]);
    expect(input()).toHaveValue("");
  });

  it("前後の空白を取り除いて追加する", async () => {
    const { user, input, tags } = setup();
    await user.type(input(), "  react {Enter}");
    expect(tags()).toEqual(["react"]);
  });

  it("空白だけなら追加しない", async () => {
    const { user, input, tags } = setup();
    await user.type(input(), "   {Enter}");
    expect(tags()).toEqual([]);
  });

  it("大文字小文字が違っても重複なら追加せず、alert で伝える", async () => {
    const { user, input, tags } = setup();
    await user.type(input(), "React{Enter}");
    await user.type(input(), "react{Enter}");
    expect(tags()).toEqual(["React"]);
    expect(screen.getByRole("alert")).toHaveTextContent("「react」は追加済みです");
  });

  it("削除ボタンで、そのタグだけ消える", async () => {
    const { user, input, tags } = setup();
    await user.type(input(), "a{Enter}b{Enter}c{Enter}");
    await user.click(screen.getByRole("button", { name: "b を削除" }));
    expect(tags()).toEqual(["a", "c"]);
  });

  it("max 個になったら入力欄を止めて、上限を伝える", async () => {
    const { user, input } = setup({ max: 2 });
    await user.type(input(), "a{Enter}");
    expect(input()).toBeEnabled();
    await user.type(input(), "b{Enter}");
    expect(input()).toBeDisabled();
    expect(screen.getByText("タグは2個までです")).toBeInTheDocument();
  });

  it("タグが変わるたびに onChange を呼ぶ", async () => {
    const onChange = vi.fn();
    const { user, input } = setup({ onChange });
    await user.type(input(), "a{Enter}b{Enter}");
    expect(onChange).toHaveBeenLastCalledWith(["a", "b"]);
    await user.click(screen.getByRole("button", { name: "a を削除" }));
    expect(onChange).toHaveBeenLastCalledWith(["b"]);
    expect(onChange).toHaveBeenCalledTimes(3);
  });
});
