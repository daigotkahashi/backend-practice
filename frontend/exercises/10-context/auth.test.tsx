// @vitest-environment jsdom
import { memo, Profiler, useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AuthProvider, useAuth } from "./auth";

function Status() {
  const { user } = useAuth();
  return <p>{user ? `${user.name} でログイン中` : "未ログイン"}</p>;
}

function Buttons() {
  const { login, logout } = useAuth();
  return (
    <>
      <button onClick={() => login("Leanne")}>ログイン</button>
      <button onClick={logout}>ログアウト</button>
    </>
  );
}

describe("AuthProvider / useAuth", () => {
  it("最初は未ログイン", () => {
    render(<AuthProvider><Status /></AuthProvider>);
    expect(screen.getByText("未ログイン")).toBeInTheDocument();
  });

  it("別の部品から login / logout すると、離れた部品にも伝わる", async () => {
    const user = userEvent.setup();
    render(
      <AuthProvider>
        <Status />
        <section><Buttons /></section>
      </AuthProvider>,
    );
    await user.click(screen.getByRole("button", { name: "ログイン" }));
    expect(screen.getByText("Leanne でログイン中")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "ログアウト" }));
    expect(screen.getByText("未ログイン")).toBeInTheDocument();
  });

  it("Provider の外で使ったら、分かるエラーにする", () => {
    vi.spyOn(console, "error").mockImplementation(() => {}); // React のエラーログを黙らせる
    expect(() => render(<Status />)).toThrow("useAuth は AuthProvider の中で使ってください");
  });

  it("親が描き直されても、ログイン状態が同じなら使う側は描き直されない", async () => {
    const user = userEvent.setup();
    const onRender = vi.fn();
    // memo の内側で計測する。memo で飛ばされれば onRender は呼ばれない
    const MemoStatus = memo(function MemoStatus() {
      return (
        <Profiler id="status" onRender={onRender}>
          <Status />
        </Profiler>
      );
    });
    function Parent() {
      const [count, setCount] = useState(0);
      return (
        <>
          <button onClick={() => setCount((c) => c + 1)}>無関係 {count}</button>
          <AuthProvider>
            <MemoStatus />
          </AuthProvider>
        </>
      );
    }
    render(<Parent />);
    expect(onRender).toHaveBeenCalledTimes(1);
    await user.click(screen.getByRole("button", { name: /無関係/ }));
    await user.click(screen.getByRole("button", { name: /無関係/ }));
    expect(onRender).toHaveBeenCalledTimes(1);
  });
});
