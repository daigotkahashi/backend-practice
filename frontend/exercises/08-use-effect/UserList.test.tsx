// @vitest-environment jsdom
import { StrictMode } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { mockFetchJson } from "../../shared/test-utils";
import { sampleUsers } from "../../shared/users";
import { UserList } from "./UserList";

describe("UserList", () => {
  it("最初は読み込み中を出す", () => {
    mockFetchJson(sampleUsers, { delayMs: 50 });
    render(<UserList />);
    expect(screen.getByRole("status")).toHaveTextContent("読み込み中…");
  });

  it("取得できたら、名前とメールアドレスを一覧で出し、読み込み中を消す", async () => {
    mockFetchJson(sampleUsers, { delayMs: 10 });
    render(<UserList />);
    const list = await screen.findByRole("list", { name: "ユーザー一覧" });
    expect(list.querySelectorAll("li")).toHaveLength(sampleUsers.length);
    expect(screen.getByText("Leanne Graham")).toBeInTheDocument();
    expect(screen.getByText("ervin@example.com", { exact: false })).toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("サーバーが 500 を返したら、エラーを出す", async () => {
    mockFetchJson({ message: "boom" }, { status: 500 });
    render(<UserList />);
    expect(await screen.findByRole("alert")).toHaveTextContent("ユーザー一覧の取得に失敗しました（HTTP 500）");
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("0件なら、そう伝える", async () => {
    mockFetchJson([]);
    render(<UserList />);
    expect(await screen.findByText("ユーザーがいません")).toBeInTheDocument();
  });

  it("アンマウントしたら、通信を中断する", () => {
    const fetchMock = mockFetchJson(sampleUsers, { delayMs: 1000 });
    const { unmount } = render(<UserList />);
    const signal = fetchMock.mock.calls[0]?.[1]?.signal;
    expect(signal).toBeDefined();
    expect(signal?.aborted).toBe(false);
    unmount();
    expect(signal?.aborted).toBe(true);
  });

  it("StrictMode で effect が2回走っても、1回目は中断され、結果は正しく出る", async () => {
    const fetchMock = mockFetchJson(sampleUsers, { delayMs: 10 });
    render(
      <StrictMode>
        <UserList />
      </StrictMode>,
    );
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[0]?.[1]?.signal?.aborted).toBe(true);
    expect(await screen.findByText("Leanne Graham")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument(); // 中断のエラーを出していない
  });
});
