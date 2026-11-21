## ヒント1
escapeHtml は `replaceAll` を4回。**`&` を最初に**置き換えないと、`<` → `&lt;` の `&` がさらに `&amp;lt;` になります。
serializeForScript は `JSON.stringify(data).replaceAll("<", "\\u003c")`。JSON の中の `<` は、読み戻すと `<` に戻ります。

## ヒント2
テンプレート文字列で組み立てます。
```ts
const body = renderToString(<UserPage users={users} />);
return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>${escapeHtml(...)}</title>
...
```
renderToString の結果は React がエスケープ済みなので、そのまま入れてよい。自分で埋め込む文字だけエスケープします。

## ヒント3
chooseRenderMode はコメントのルールを if で上から順に書くだけです。
大事なのはコードより「なぜそのルールか」。ISR は「SSG の作り置き」と「SSR の新しさ」の中間で、Next.js の `revalidate` がこれです。
