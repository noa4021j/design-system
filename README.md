# Catalyst

Catalyst は、アイデアや情報を高品質な成果物へと変換するための noa4021j のデザインシステムです。人間と AI による知的作業の共通基盤として、設計原則、CSS デザイントークン、Lit 製の Web Components を提供します。

[Storybook](https://noa4021j.github.io/design-system/)

## Installation

自身のプロジェクトでは、ブランチ・タグ・コミットを指定してインストールします（以下は `main` の例）。

```sh
pnpm add 'git+https://github.com/noa4021j/design-system.git#main'
```

ローカルリポジトリを利用する場合は、design-system で `pnpm build` を実行してから利用側で `pnpm add link:../design-system` を実行します。

## Usage

```ts
import '@noa4021j/design-system/tokens.css';
import { defineElements } from '@noa4021j/design-system';

defineElements();
```

```html
<omi-callout kind="tip">補足情報</omi-callout>
```

`defineElements()` はブラウザ側で実行します。テーマは `data-theme="light"` / `data-theme="dark"` で切り替えます。

HTML、React、Svelte などでは同じカスタム要素を使用します。React・Svelte で型チェックが必要な場合は、利用する要素の型を各フレームワークの型宣言に追加します。

ビルド済みの `dist/omi.js` を直接ブラウザで使う場合は、同梱される `dist/THIRD-PARTY-LICENSES.md` も保持してください。

## Development

Node.js と pnpm のバージョンは `package.json` に固定しています。

```sh
pnpm install --frozen-lockfile
pnpm storybook
```

デザイン仕様とコンポーネントの利用例は [Storybook](http://localhost:6006) で確認できます。

配布物のビルドは `pnpm build` を実行します。

## Testing

初回のみ Playwright の Chromium をインストールします。

```sh
pnpm exec playwright install chromium
pnpm typecheck
pnpm knip
pnpm test
```

Storybook の Story で操作テストと Light / Dark の VRT を実行します。意図した変更がある場合は `pnpm test:storybook:update` で基準画像を更新し、各コンポーネントの `__screenshots__/` にある画像の差分を確認してください。

## License

Copyright (c) 2026 noa4021j. All rights reserved.

See [LICENSE](LICENSE). Third-party materials remain subject to their respective licenses.
