// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { mockFetchJson } from "../../shared/test-utils";
import { sampleUsers } from "../../shared/users";
import { UserCard } from "./UserCard";
import { UserGrid } from "./UserGrid";
import { UserPage } from "./UserPage";

const user = sampleUsers[1]!;

describe("UserCard（props だけで描ける）", () => {
  it("名前・メール・会社名を出す", () => {
    render(<ul><UserCard user={user} selected={false} onSelect={() => {}} /></ul>);
    expect(screen.getByRole("listitem")).toBeInTheDocument();
    const button = screen.getByRole("button");
    expect(button).toHaveTextContent(user.name);
    expect(button).toHaveTextContent(user.email);
    expect(button).toHaveTextContent(user.company.name);
  });

  it("selected を aria-pressed で伝える", () => {
    const { rerender } = render(<ul><UserCard user={user} selected={false} onSelect={() => {}} /></ul>);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "false");
    rerender(<ul><UserCard user={user} selected onSelect={() => {}} /></ul>);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("押すと onSelect(user.id)", async () => {
    const onSelect = vi.fn();
    render(<ul><UserCard user={user} selected={false} onSelect={onSelect} /></ul>);
    await userEvent.click(screen.getByRole("button"));
    expect(onSelect).toHaveBeenCalledWith(user.id);
  });
});

describe("UserGrid", () => {
  it("ユーザーの数だけカードを並べ、selectedId のカードだけ押された状態", () => {
    render(<UserGrid users={sampleUsers} selectedId={2} onSelect={() => {}} />);
    const list = screen.getByRole("list", { name: "ユーザー一覧" });
    expect(list.querySelectorAll("li")).toHaveLength(sampleUsers.length);
    const pressed = screen.getAllByRole("button", { pressed: true });
    expect(pressed).toHaveLength(1);
    expect(pressed[0]).toHaveTextContent("Ervin Howell");
  });

  it("0件なら emptyText を出す（省略時は既定の文言）", () => {
    const { rerender } = render(<UserGrid users={[]} selectedId={null} onSelect={() => {}} />);
    expect(screen.getByText("ユーザーがいません")).toBeInTheDocument();
    rerender(<UserGrid users={[]} selectedId={null} onSelect={() => {}} emptyText="お気に入りはまだありません" />);
    expect(screen.getByText("お気に入りはまだありません")).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});

describe("UserPage（切り出した後も同じ動き）", () => {
  it("取得して並べ、押すと選択中の名前が変わる", async () => {
    mockFetchJson(sampleUsers);
    render(<UserPage />);
    await userEvent.click(await screen.findByRole("button", { name: /Clementine Bauch/ }));
    expect(screen.getByText("選択中: Clementine Bauch")).toBeInTheDocument();
  });
});

describe("分け方のルール", () => {
  const read = (f: string) =>
    readFileSync(new URL(f, import.meta.url), "utf8").replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");

  it.each(["./UserCard.tsx", "./UserGrid.tsx"])("%s は fetch / useEffect / useState を使わない", (file) => {
    expect(read(file)).not.toMatch(/\bfetch\b|getUsers|useEffect|useState/);
  });

  it("UserGrid は UserCard を使っている", () => {
    expect(read("./UserGrid.tsx")).toMatch(/<UserCard\b/);
  });

  it("UserPage は UserGrid を使っている", () => {
    expect(read("./UserPage.tsx")).toMatch(/<UserGrid\b/);
  });
});
