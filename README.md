# Go & MySQL バックエンド入門チュートリアル

バックエンド未経験者向けの学習サイトです。ブラウザで `index.html` を開くだけで使えます（ビルド・依存パッケージ不要の静的サイト）。

## 開き方

```bash
open index.html
```

## 構成

| ファイル | 内容 |
|---|---|
| `index.html` | ホーム（学習ロードマップ） |
| `ch01` 〜 `ch04` | バックエンド基礎・Go環境構築・Go文法・Webサーバー |
| `ch05` 〜 `ch07` | MySQL入門・SQL応用(JOIN)・DB設計と正規化 |
| `ch08` 〜 `ch10` | Go+MySQL連携・REST API総合演習・ビルドとデプロイ |
| `style.css` / `nav.js` | 全ページ共通のデザインとサイドバー |

各章にはゴール・実行できるコード・演習問題が付いています。第1章から順に進めてください。

## フロントエンド・ドリル

`frontend/` は別カリキュラムです。非同期処理、TypeScriptの型、状態の置き場所、Playwright による E2E などを、
**自分でコードを書き、用意されたテストで採点する**課題集（19題）です。詳しくは [frontend/README.md](frontend/README.md)。

```bash
cd frontend
npm install
npm run status
```
