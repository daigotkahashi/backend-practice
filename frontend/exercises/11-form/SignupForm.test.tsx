// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { deferred } from "../../shared/test-utils";
import { SignupForm } from "./SignupForm";

function setup(onSubmit = vi.fn(async () => {})) {
  const user = userEvent.setup();
  render(<SignupForm onSubmit={onSubmit} />);
  return {
    user,
    onSubmit,
    email: () => screen.getByLabelText("メールアドレス"),
    password: () => screen.getByLabelText("パスワード"),
    submit: () => screen.getByRole("button", { name: /登録する|送信中…/ }),
  };
}

describe("SignupForm", () => {
  it("ラベルで入力欄を見つけられ、最初はエラーを出さない", () => {
    const f = setup();
    expect(f.email()).toBeInTheDocument();
    expect(f.password()).toHaveAttribute("type", "password");
    expect(f.email()).not.toHaveAttribute("aria-invalid", "true");
    expect(screen.queryByText(/入力してください|正しくありません|8文字以上/)).not.toBeInTheDocument();
  });

  it("空で送信すると、エラーを出し、入力欄と結びつけ、onSubmit は呼ばない", async () => {
    const f = setup();
    await f.user.click(f.submit());
    expect(f.email()).toHaveAttribute("aria-invalid", "true");
    expect(f.email()).toHaveAccessibleDescription("メールアドレスを入力してください");
    expect(f.password()).toHaveAttribute("aria-invalid", "true");
    expect(f.password()).toHaveAccessibleDescription("パスワードは8文字以上にしてください");
    expect(f.onSubmit).not.toHaveBeenCalled();
  });

  it("最初のエラーの入力欄にフォーカスを移す", async () => {
    const f = setup();
    await f.user.type(f.email(), "leanne@example.com");
    await f.user.click(f.submit());
    expect(f.password()).toHaveFocus();
    expect(f.email()).not.toHaveAttribute("aria-invalid", "true");
  });

  it("@ のないメールアドレスは形式エラー", async () => {
    const f = setup();
    await f.user.type(f.email(), "leanne.example.com");
    await f.user.type(f.password(), "12345678");
    await f.user.click(f.submit());
    expect(f.email()).toHaveAccessibleDescription("メールアドレスの形式が正しくありません");
    expect(f.email()).toHaveFocus();
  });

  it("正しければ onSubmit を呼び、送信中はボタンを止め、成功を伝える", async () => {
    const d = deferred<void>();
    const f = setup(vi.fn(() => d.promise));
    await f.user.type(f.email(), "leanne@example.com");
    await f.user.type(f.password(), "12345678");
    await f.user.click(f.submit());

    expect(f.onSubmit).toHaveBeenCalledWith({ email: "leanne@example.com", password: "12345678" });
    expect(f.submit()).toBeDisabled();
    expect(f.submit()).toHaveTextContent("送信中…");

    await f.user.click(f.submit()); // 二重送信しない
    expect(f.onSubmit).toHaveBeenCalledTimes(1);

    d.resolve();
    expect(await screen.findByRole("status")).toHaveTextContent("登録しました");
    expect(f.submit()).toBeEnabled();
  });

  it("onSubmit が失敗したら、その message を伝える", async () => {
    const f = setup(vi.fn(async () => { throw new Error("このメールアドレスは登録済みです"); }));
    await f.user.type(f.email(), "leanne@example.com");
    await f.user.type(f.password(), "12345678");
    await f.user.click(f.submit());
    expect(await screen.findByRole("alert")).toHaveTextContent("このメールアドレスは登録済みです");
    expect(f.submit()).toBeEnabled();
  });
});
