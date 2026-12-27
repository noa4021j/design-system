# AGENTS.md

Catalyst は個人プロジェクトです。このファイルは、リポジトリを開発する人間・AI エージェントおよび自身のプロジェクトで Catalyst を利用する際の作業指針を定義します。

## Project

- プロジェクトの目的と設計思想は [README.md](README.md) を参照する。
- 設計原則と指針は `src/docs/principle.mdx`、`src/docs/guidance.mdx` を参照する。
- CSS デザイントークンの定義元は `src/tokens.css` とする。
- Lit 製 Web Components は `src/components/`、設計仕様と Patterns は `src/docs/` で管理する。
- コンポーネントの実装や設計仕様を変更した場合は、関連する Story の内容と整合させる。

## Installation

自身のプロジェクトでは、ブランチ・タグ・コミットを指定してインストールする（以下は `main` の例）。

```sh
pnpm add 'git+https://github.com/noa4021j/design-system.git#main'
```

ローカルリポジトリを利用する場合は、design-system で `pnpm build` を実行してから利用側で `pnpm add link:../design-system` を実行する。

## Usage

```ts
import '@noa4021j/design-system/tokens.css';
import { defineElements } from '@noa4021j/design-system';

defineElements();
```

```html
<omi-callout kind="tip">補足情報</omi-callout>
```

- `defineElements()` はブラウザ側で実行する。テーマは `data-theme="light"` / `data-theme="dark"` で切り替える。
- HTML、React、Svelte などでは同じカスタム要素を使用する。React・Svelte で型チェックが必要な場合は、利用する要素の型を各フレームワークの型宣言に追加する。
- ビルド済みの `dist/omi.js` を直接ブラウザで使用する場合は、同梱される `dist/THIRD-PARTY-LICENSES.md` も保持する。

## Development

Node.js と pnpm のバージョンは `package.json` の定義に従う。

```sh
pnpm install --frozen-lockfile
pnpm storybook
```

デザイン仕様とコンポーネントの利用例は [Storybook](http://localhost:6006) で確認する。

```sh
pnpm build
pnpm build-storybook
```

ライブラリは `dist/` に、静的な Storybook は `storybook-static/` に生成される。

## Plugin

- リポジトリを単一の Agent Plugins パッケージとして扱う。マニフェストはルートの `plugin.json`、Skill は `skills/catalyst/SKILL.md` で管理する。
- `plugin.json` のバージョンは `package.json` と一致させる。
- Skill は既存の `src/` の設計仕様やコンポーネントを参照し、仕様や実装を複製しない。
- `dist/` はビルド成果物で Git 管理外のため、Plugin の利用時に存在することを前提としない。
- Plugin を変更した場合は、マニフェスト、Skill の参照先、対象環境での利用時の動作を確認する。

## Testing

初回のみ Playwright の Chromium をインストールする。

```sh
pnpm exec playwright install chromium
```

変更内容に応じて次の検証を実行する。

```sh
pnpm typecheck
pnpm knip
pnpm test
```

Storybook の Story で操作テストと Light / Dark の VRT を実行する。意図した変更がある場合に限り、`pnpm test:storybook:update` で基準画像を更新し、各コンポーネントの `__screenshots__/` にある画像の差分を確認する。
