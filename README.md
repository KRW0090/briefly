# Briefly

AIに渡す曖昧な依頼を、目的・前提・制約・完了条件が揃った実行可能なブリーフに整えるローカル完結Webアプリです。

## 主な機能

- 7つの観点で依頼を構造化
- 入力の充足度をリアルタイム表示
- 用途別テンプレート
- AIへ貼り付けられるMarkdownへ変換
- ブラウザ内への自動保存とJSON書き出し
- PWA対応。入力内容を外部へ送信しない

## 開発

```bash
bun install
bun run dev
```

テストと本番ビルド:

```bash
bun test
bun run build
```

## 公開

依存パッケージはありません。`bun run build` で生成される `dist/` を静的ホスティングへ公開できます。

- Cloudflare Pages / Netlify: Build command `bun run build`, Output directory `dist`
- GitHub Pages: `main` ブランチへの更新時にGitHub Actionsから自動公開

## プライバシー

入力内容はブラウザの `localStorage` にのみ保存されます。外部APIや分析SDKは利用していません。
