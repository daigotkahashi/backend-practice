// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { sampleUsers } from "../../shared/users";
import { Dashboard } from "./Dashboard";
import { renderCount, resetRenderLog } from "./render-log";

beforeEach(() => resetRenderLog());

const rows = () => sampleUsers.map((u) => renderCount(`row-${u.id}`));

function setup() {
  const user = userEvent.setup();
  render(<Dashboard users={sampleUsers} />);
  return { user, counter: () => screen.getByRole("button", { name: /カウント/ }) };
}

describe("動き（最適化しても変わらないこと）", () => {
  it("押すと選択、もう一度押すと解除", async () => {
    const { user } = setup();
    const ervin = screen.getByRole("button", { name: "Ervin Howell" });
    await user.click(ervin);
    expect(ervin).toHaveAttribute("aria-pressed", "true");
    await user.click(ervin);
    expect(ervin).toHaveAttribute("aria-pressed", "false");
  });

  it("絞り込みとカウントが効く", async () => {
    const { user, counter } = setup();
    await user.type(screen.getByLabelText("絞り込み"), "ba");
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    await user.click(counter());
    await user.click(counter());
    expect(counter()).toHaveTextContent("カウント 2");
    expect(screen.getByText("全4人 / 会社4社")).toBeInTheDocument();
  });
});

describe("描き直しを減らす", () => {
  it("1. カウントを押しても Row は描き直されない", async () => {
    const { user, counter } = setup();
    expect(rows()).toEqual([1, 1, 1, 1]);
    await user.click(counter());
    await user.click(counter());
    expect(rows()).toEqual([1, 1, 1, 1]);
  });

  it("2. カウントを押しても computeStats は再計算されない", async () => {
    const { user, counter } = setup();
    const before = renderCount("computeStats");
    await user.click(counter());
    await user.click(counter());
    expect(renderCount("computeStats")).toBe(before);
  });

  it("3. 選択で描き直されるのは、外れた行と選ばれた行だけ", async () => {
    const { user } = setup();
    await user.click(screen.getByRole("button", { name: "Leanne Graham" }));
    expect(rows()).toEqual([2, 1, 1, 1]);
    await user.click(screen.getByRole("button", { name: "Clementine Bauch" }));
    expect(rows()).toEqual([3, 1, 2, 1]);
  });

  it("4. 絞り込んでも、表示され続ける行は描き直されない", async () => {
    const { user } = setup();
    await user.type(screen.getByLabelText("絞り込み"), "e"); // 4人とも名前に e を含む
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(rows()).toEqual([1, 1, 1, 1]);
  });
});
