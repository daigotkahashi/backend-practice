import { describe, expect, it } from "vitest";
import { sampleUsers, type User } from "../../shared/users";
import { buildUserPage, escapeHtml, serializeForScript } from "./build";
import { chooseRenderMode } from "./choose";

describe("escapeHtml", () => {
  it("& < > \" を文字参照にする", () => {
    expect(escapeHtml(`Tom & "Jerry" <b>`)).toBe("Tom &amp; &quot;Jerry&quot; &lt;b&gt;");
  });
  it("& を最初に置き換える（二重に置き換えない）", () => {
    expect(escapeHtml("<")).toBe("&lt;");
  });
});

describe("serializeForScript", () => {
  it("JSON として読み戻せる", () => {
    expect(JSON.parse(serializeForScript({ a: [1, "x"] }))).toEqual({ a: [1, "x"] });
  });
  it("< を含まない（</script> で抜け出せない）", () => {
    const s = serializeForScript({ name: "</script><script>alert(1)</script>" });
    expect(s).not.toContain("<");
    expect(JSON.parse(s)).toEqual({ name: "</script><script>alert(1)</script>" });
  });
});

describe("buildUserPage", () => {
  const html = () => buildUserPage(sampleUsers);

  it("完全な HTML 文書", () => {
    expect(html()).toMatch(/^<!doctype html>/i);
    expect(html()).toContain('<html lang="ja">');
  });

  it("title に人数", () => {
    expect(html()).toContain("<title>ユーザー一覧（4人）</title>");
  });

  it("meta description に先頭3人の名前", () => {
    expect(html()).toContain('<meta name="description" content="Leanne Graham、Ervin Howell、Clementine Bauch">');
  });

  it("JavaScript を動かさなくても、名前が HTML に入っている（SEO）", () => {
    const root = html().match(/<div id="root">([\s\S]*?)<\/div>/)?.[1] ?? "";
    for (const u of sampleUsers) expect(root).toContain(u.name);
    expect(root).toContain('href="/users/2"');
  });

  it("データを JSON で埋め込み、読み戻せる", () => {
    const json = html().match(/<script id="__DATA__" type="application\/json">([\s\S]*?)<\/script>/)?.[1];
    expect(json).toBeDefined();
    expect(JSON.parse(json!)).toEqual(sampleUsers);
  });

  it("名前に危ない文字があっても、script から抜け出さず、title も壊れない", () => {
    const evil: User = { ...sampleUsers[0]!, name: '</script><script>alert("xss")</script>' };
    const page = buildUserPage([evil]);
    expect(page.match(/<script/g)).toHaveLength(1); // 埋め込みの1つだけ
    expect(page).toContain('<meta name="description" content="&lt;/script&gt;&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;">');
  });
});

describe("chooseRenderMode", () => {
  it.each([
    ["管理画面", { seo: false, personalized: true, updatesPerDay: 1000 }, "CSR"],
    ["マイページ", { seo: false, personalized: true, updatesPerDay: 0 }, "CSR"],
    ["ログイン後のおすすめ（SEO も欲しい）", { seo: true, personalized: true, updatesPerDay: 10 }, "SSR"],
    ["会社概要", { seo: true, personalized: false, updatesPerDay: 0 }, "SSG"],
    ["ブログ記事", { seo: true, personalized: false, updatesPerDay: 2 }, "ISR"],
    ["株価ページ", { seo: true, personalized: false, updatesPerDay: 100000 }, "SSR"],
    ["ちょうど1分に1回", { seo: true, personalized: false, updatesPerDay: 1440 }, "SSR"],
    ["SEO 不要でも、誰が見ても同じなら作り置き", { seo: false, personalized: false, updatesPerDay: 0 }, "SSG"],
  ] as const)("%s → %s", (_label, page, expected) => {
    expect(chooseRenderMode(page)).toBe(expected);
  });
});
