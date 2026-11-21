// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CommentView, safeUrl } from "./CommentView";

describe("safeUrl", () => {
  it.each(["https://example.com", "http://example.com/a?b=1", "mailto:a@example.com"])("%s は通す", (url) => {
    expect(safeUrl(url)).toBe(url);
  });

  it.each([
    "javascript:alert(1)",
    "JavaScript:alert(1)",
    "  javascript:alert(1)",
    "java\tscript:alert(1)",
    "data:text/html,<script>alert(1)</script>",
    "vbscript:msgbox(1)",
    "",
    "ただの文字",
  ])("%j は null", (url) => {
    expect(safeUrl(url)).toBeNull();
  });
});

describe("CommentView", () => {
  it("本文の HTML を解釈しない（img 要素が作られない）", () => {
    const { container } = render(
      <CommentView comment={{ author: "a", website: "https://example.com", body: '<img src=x onerror="alert(1)">' }} />,
    );
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText('<img src=x onerror="alert(1)">')).toBeInTheDocument();
  });

  it("dangerouslySetInnerHTML を使わずに、改行を保つ", () => {
    const { container } = render(<CommentView comment={{ author: "a", website: "https://example.com", body: "1行目\n2行目" }} />);
    const p = container.querySelector("p")!;
    expect(p.textContent).toBe("1行目\n2行目");
    expect(p).toHaveStyle({ whiteSpace: "pre-wrap" });
  });

  it("安全な URL ならリンクにする", () => {
    render(<CommentView comment={{ author: "Leanne", website: "https://example.com", body: "" }} />);
    expect(screen.getByRole("link", { name: "Leanne" })).toHaveAttribute("href", "https://example.com");
  });

  it("危ない URL ならリンクにせず、名前だけ出す", () => {
    render(<CommentView comment={{ author: "悪い人", website: "javascript:alert(1)", body: "" }} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.getByText("悪い人")).toBeInTheDocument();
  });
});
