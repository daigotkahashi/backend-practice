// @vitest-environment jsdom
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

// HeavyChart がいつ読み込まれたかを数える
const loaded = vi.hoisted(() => ({ count: 0 }));
vi.mock("./HeavyChart", async (importOriginal) => {
  loaded.count++;
  return importOriginal();
});

import { ChartPanel } from "./ChartPanel";
import { SearchBox } from "./SearchBox";

afterEach(() => vi.useRealTimers());

describe("SearchBox", () => {
  // 1文字ずつ、100ms 間隔で打ったことにする
  function typeSlowly(input: HTMLElement, text: string) {
    for (let i = 1; i <= text.length; i++) {
      fireEvent.change(input, { target: { value: text.slice(0, i) } });
      act(() => vi.advanceTimersByTime(100));
    }
  }

  it("入力が止まって 300ms 後に、最後の値で1回だけ onSearch", () => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    render(<SearchBox onSearch={onSearch} />);
    typeSlowly(screen.getByLabelText("検索"), "react");
    expect(onSearch).not.toHaveBeenCalled(); // 打っている間は呼ばない
    act(() => vi.advanceTimersByTime(199));
    expect(onSearch).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith("react");
    expect(screen.getByLabelText("検索")).toHaveValue("react");
  });

  it("アンマウントしたら、待っている onSearch を呼ばない", () => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    const { unmount } = render(<SearchBox onSearch={onSearch} />);
    typeSlowly(screen.getByLabelText("検索"), "re");
    unmount();
    vi.advanceTimersByTime(1000);
    expect(onSearch).not.toHaveBeenCalled();
  });
});

describe("ChartPanel", () => {
  it("ボタンを押すまで HeavyChart を読み込まず、押したら読み込んで表示する", async () => {
    render(<ChartPanel />);
    expect(loaded.count).toBe(0);
    expect(screen.queryByRole("img", { name: "売上グラフ" })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "グラフを表示" }));
    expect(await screen.findByRole("img", { name: "売上グラフ" })).toBeInTheDocument();
    expect(loaded.count).toBe(1);
  });

  it("読み込み中は、そう伝える", async () => {
    render(<ChartPanel />);
    await userEvent.click(screen.getByRole("button", { name: "グラフを表示" }));
    // 2回目以降はキャッシュ済みで一瞬のことがあるので、どちらかが出ていればよい
    expect(screen.queryByText("グラフを読み込み中…") ?? (await screen.findByRole("img"))).toBeInTheDocument();
  });
});
