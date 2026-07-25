# @noa4021j/design-system

> デザイントークンと素の CSS。フレームワークに依存しない。

noa4021j のサイト群で共有するデザインシステム。トークンの正は [tokens.json](tokens.json)（W3C DTCG 形式）で、CSS はそこから生成する。

**特定のフレームワークを前提にしない。** Astro・React・素の HTML、どこでも `<link>` か `@import` で読める。Astro 固有・Starlight 固有の語彙はこのパッケージに一切含めない。それらは利用側のアダプタ層で吸収する。

## Exports

| 指定子 | 中身 |
|---|---|
| `@noa4021j/design-system/tokens.css` | CSS カスタムプロパティ。`tokens.json` からの生成物 |
| `@noa4021j/design-system/content.css` | `.noa-prose` — 長文コンテンツの組版 |
| `@noa4021j/design-system/components.css` | `--noa-*` の仕様と `.noa-callout` / `.noa-badge` / `.noa-chip` / `.noa-card` / `.noa-codeblock` |
| `@noa4021j/design-system/decor.css` | `.noa-bg-*` — 背景装飾ユーティリティ |
| `@noa4021j/design-system/tokens.json` | トークン本体。Figma やモバイルへ展開する場合に使う |

読み込み順は `tokens.css` を先頭にする。他の2つは変数を参照するため。

## Usage

```css
@import "@noa4021j/design-system/tokens.css";
@import "@noa4021j/design-system/content.css";
@import "@noa4021j/design-system/decor.css";
```

ライト / ダークは `<html>` の `data-theme="dark"` で切り替わる。`tokens.css` が `:root` をライト、`[data-theme="dark"]` をダークとして定義している。

### components.css は2層になっている

1. **カスタムプロパティ（`--noa-*`）** — 意匠の仕様そのもの
2. **汎用クラス（`.noa-*`）** — それを適用した実装

利用側のフレームワークが独自のマークアップを吐く場合、汎用クラスは使えないが 1 の変数は参照できる。値の正をこの1箇所に保ったまま、任意のセレクタへ意匠を移せる。実際 knowledge-base の Starlight アダプタは、`.starlight-aside` や `.sl-badge` に対して `--noa-callout-*` / `--noa-badge-*` を当てている。

Callout は `--noa-callout-color` を差し替えるだけで種別が切り替わる。地・枠・ラベルをすべてその1色から `color-mix()` で導いているため、色を1つ変えれば全体が追従する。

### content.css は上書き層

`.noa-prose` は**単体で完結した組版ではない**。余白・見出しサイズ・リストのインデントといった土台は、下地の組版レイヤーが供給する前提で、その上に色・書体・囲みの意匠だけを乗せる。

下地には `@tailwindcss/typography`、Starlight の `markdown.css`、あるいは独自リセットなどを想定している。

### フォント

`--font-sans` は IBM Plex Sans JP、`--font-mono` は JetBrains Mono を指す。**このパッケージはフォントを同梱しない。** 利用側が Google Fonts なり `@fontsource` なりで供給する。

## トークンの更新

`tokens.json` を編集して再生成する。**`dist/tokens.css` を直接編集しない。**

```bash
pnpm build
```

`pnpm verify` は生成せず、`dist/tokens.css` が `tokens.json` と一致しているかだけを検査する（ずれていれば異常終了）。

### 生成規則

`scripts/build-tokens.mjs` が変換を担う。素直な写経ではない箇所は次の通り。

| 変換 | 内容 |
|---|---|
| `color.light.body` | `--body` ではなく `--body-c`。`--color-body` 等との混同を避けるため |
| `rgba(1,2,3,0.4)` | `rgba(1, 2, 3, 0.4)` へ空白を正規化 |
| `motion.duration` | `150ms` → `0.15s` |
| `elevation.*` | shadow 複合値を CSS の影構文へ。`{color.light.shadowSoft}` は `var(--shadow-soft)` に解決 |
| `color.code` | `light` を `:root`、`dark` を `[data-theme="dark"]` へ。どちらも `--code-*` という同じ名前で出力する |
| `motion.revealDistance` / `staggerStep` | CSS 変数として出力しない。`@keyframes fadeUp` の中とJS側で使う |

> **改訂**: コードブロックは当初「テーマ不変（常にダーク面）」と定義していたが、ライト/ダークで切り替える方式へ変更した。`color.code.light` / `color.code.dark` の2組を持つ。

## 利用側

- [knowledge-base](../knowledge-base) — Starlight。`src/styles/starlight-adapter.css` で `--sl-*` へ橋渡ししている
- [noa4021j.github.io](../noa4021j.github.io) — Astro + Tailwind v4。`global.css` から4ファイルを `@import` し、`@theme inline` でTailwindのユーティリティへ流している

どちらも `link:../design-system` で参照している。**`file:` ではなく `link:`** である点が重要で、`file:` だと pnpm がパッケージをストアへコピーするため、こちら側の編集が反映されずに黙って古いまま使われる。

### シンタックスハイライト

ハイライタのテーマはビルド時に解決されるため CSS 変数を参照できない。利用側は `tokens.json` を直接読んでテーマを組み立てる。knowledge-base は Expressive Code、ポートフォリオは Shiki を使っているが、どちらも `color.code.light` / `color.code.dark` から同じ手順で生成している。

## Preview

デザインシステムの定義を網羅した単一HTMLを生成する。ビルドツールもサーバーも要らず、開くだけで確認できる。

```bash
pnpm preview   # preview/index.html を生成
open preview/index.html
```

見本はすべて `tokens.json` から生成しているので、トークンを変えればプレビューも追従する。値をハードコードしていない。
