# @noa4021j/design-system

noa4021j のデザインシステムです。統一されたデザインと UI の実現に向け、CSS のデザイントークンと Lit 製の Web Components を提供します。

## Installation

利用したいブランチ・タグ・コミットを指定してインストールします（以下は `main` の例）。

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

HTML・React・Svelte などでの利用方法は [Getting Started](src/docs/getting-started.mdx) を参照してください。

## Development

Node.js 26.15.1（`.node-version`）、pnpm 10.34.10 を使用します。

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
