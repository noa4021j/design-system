# @noa4021j/design-system

omiのサイトで共有するLit製Web Componentsライブラリです。React・Svelte・通常のHTMLで同じカスタム要素を使えます。部品の基礎となるデザイントークンはCSSで定義し、デザイン仕様と利用例はStorybookで公開します。

## 開発

Node.js 22.12以上、pnpm 10.30.3を使用します。

```sh
pnpm install
pnpm storybook
```

Storybookは `http://localhost:6006` で起動します。

| コマンド | 内容 |
|---|---|
| `pnpm build` | Viteでモジュールとブラウザバンドルをビルドし、`tsc` で配布用の型を生成 |
| `pnpm typecheck` | 配布対象のソースを型検査 |
| `pnpm knip` | 未使用ファイル・export・依存関係を検出 |
| `pnpm test` | Vitestの単体テストとStorybookテスト |
| `pnpm test:storybook` | 全Storyの描画・動作・VRT（Light / Dark） |
| `pnpm test:storybook:update` | StorybookのVRT基準画像を更新 |
| `pnpm build-storybook` | Storybookの静的サイトを生成 |
| `pnpm pack` | ビルドして配布用のtarballを生成 |

## テスト方針

| 検証対象 | 手段 |
|---|---|
| コンポーネントの見た目・配色・余白 | Storybook の Story を対象にした VRT |
| 属性・slot・クリックなどの動作 | Storybook の `play` |
| パッケージの公開API・SSR互換性 | Vitestの単体テスト |
| アクセシビリティ | Storybook A11y |

コンポーネント固有のテストは Storybook に集約し、独立したブラウザテストは設けません。[Storybook公式のVitestアドオン](https://storybook.js.org/docs/10/writing-tests/integrations/vitest-addon)（`@storybook/addon-vitest`）が各 Story を自動でテストに変換し、Playwright の Chromium で描画と `play` を検証します。Storybook の Test パネルからも実行できます（Light のみ）。アクセシビリティは A11y アドオンで確認します。トークン全組み合わせのコントラスト計算や、iframe固有のタグ登録については個別の自動テストを設けません。

### VRT の実行

StorybookのDocsアドオンがブラウザテストの依存関係の事前最適化で `react-dom/client` を要求するため、`react-dom` は開発依存に含めています（配布するWeb ComponentsはReactに依存しません）。Vitestでも配布ビルドと同じES2022変換を使います。

Vitest Browser Mode の [`toMatchScreenshot`](https://vitest.dev/api/browser/assertions#tomatchscreenshot)（実験的API）を使います。`.storybook/vitest.setup.ts` の共通 `afterEach` で、各 Story の描画と `play` の完了後に画像を比較します。CLIでは Light / Dark の両テーマを検証し、アカウント連携や外部サービスへのアップロードは不要です。

```sh
pnpm install
pnpm exec playwright install chromium
pnpm test:storybook:update
pnpm test:storybook
```

基準画像は各コンポーネントの `src/components/<部品>/__screenshots__/` にStoryとコロケーションして保存し、Git で管理します。画像名にはStory名、テーマ、ブラウザ、OSを含めます（例: `default-light-chromium-darwin.png`）。比較に失敗した際の差分画像は `.vitest-attachments/` に出力されます。意図した変更だけを基準画像に反映し、差分を確認してコミットします。OSによる描画差があるため、画像の基準はOS・ブラウザ別に保存します。

## ソースの配置

| 配置 | 内容 |
|---|---|
| `src/components/<部品>/` | Lit部品、`*.styles.ts`（Litの`css`テンプレート）、Story（表示・動作検証）、`__screenshots__/`（VRT基準画像）、部品の公開入口 |
| `src/docs/foundations/` | 色、文字、レイアウトのMDXガイドと採用済みトークンの表示用TS/TSX |
| `src/docs/` | 概要・導入方法のMDX |
| `src/shared/base.styles.ts` | Shadow DOM内で使用する共通スタイル |
| `src/tokens.css` | 採用済みデザイントークンの正本（CSS変数とテーマ） |
| `.storybook/` | Storybookの設定、テーマ・フォントの読み込み、VRTの共通設定 |
| `src/index.ts` | Lit部品のクラス、型と登録関数を公開する入口 |

部品の使い分けとControlsは `*.stories.ts` のDocsメタデータと `argTypes` に記載します。Storyの描画は通常のLitテンプレートで定義し、サンプル画像なども必要な部品の近くに置きます。Foundationsの表示スタイルは対応するTSXにまとめ、見本と部品は `tokens.css` のCSS変数を参照します。ドキュメントとStory専用のスタイル・画像（VRTの基準画像を含む）はnpmパッケージの対象外です。

## パッケージの利用

利用側の `package.json` に依存を追加して `pnpm install` します。隣接するローカルリポジトリを使う場合は、先に design-system で `pnpm build` を実行してください。

```json
{
  "dependencies": {
    "@noa4021j/design-system": "link:../design-system"
  }
}
```

GitHub上のビルド可能なバージョンを利用する場合は、依存の値を `git+https://github.com/noa4021j/design-system.git#main` に変更します。npmレジストリへの公開は必須ではありません。GitHubから取得する場合、変更を先に対象ブランチへ反映してください。

| import先 | 内容 |
|---|---|
| `@noa4021j/design-system`（または `/elements`） | 公開クラス・型・`defineElements()` |
| `@noa4021j/design-system/tokens.css` | コンポーネントが参照するCSS変数、Light/Dark |
| `@noa4021j/design-system/elements/chip` | 部品単体のクラス・型 |
| `@noa4021j/design-system/browser` | Litを同梱したブラウザ向けES Module |

```ts
import '@noa4021j/design-system/tokens.css';
import { defineElements } from '@noa4021j/design-system';

defineElements();
```

```html
<omi-chip href="/notes">記事を読む</omi-chip>
```

一度登録すれば、各画面でタグ・属性・slot・DOMイベントを使用できます。特定の部品だけを使う場合は `@noa4021j/design-system/elements/chip` などから部品のクラスを読み込み、個別に登録することもできます。

`data-theme="light"` または `data-theme="dark"` をルート要素や対象のセクションに設定します。部品は外側のCSS変数を継承し、公開するCSS partsで部品内部のスタイルを調整できます。

素のHTMLでは、`src/tokens.css` とビルドした `dist/omi.js` を各サイトで配信します。

```html
<link rel="stylesheet" href="/assets/tokens.css">
<script type="module">
  import { defineElements } from '/assets/omi.js';
  defineElements();
</script>
<omi-callout kind="tip">共通の見た目とAPIを使えます。</omi-callout>
```

### React / Svelte

タグはクライアントで登録します。型宣言はWeb Components標準のクラスと`HTMLElementTagNameMap`を提供します。ReactのJSXやSvelteのテンプレートで型チェックする場合は、利用側で型を拡張してください（[定義例](src/docs/getting-started.mdx)）。

```tsx
import '@noa4021j/design-system/tokens.css';
import { defineElements } from '@noa4021j/design-system';

defineElements();

export function Example() {
  return <omi-callout kind="note">Reactが管理する内容です。</omi-callout>;
}
```

```svelte
<script lang="ts">
  import { onMount } from 'svelte';
  import { defineElements } from '@noa4021j/design-system';
  import '@noa4021j/design-system/tokens.css';

  onMount(() => { defineElements(); });
</script>

<omi-callout kind="note">Svelteが管理する内容です。</omi-callout>
```

## 部品の公開API

| 要素 | 属性・プロパティ | slot | CSS parts |
|---|---|---|---|
| `omi-badge` | 標準のHTML属性 | 本文 | base |
| `omi-callout` | `kind`（note / tip / warn / danger）、`label` | 本文、`label` | base、label、body |
| `omi-card` | `heading`、`heading-level` / `headingLevel`（1〜6）、`variant`（default / plain / ruled / link） | 本文、`heading`、`footer`、`eyebrow`、`marker` | base、heading、body、footer |
| `omi-chip` | `href`、`target`、`rel`、`disabled`、`variant`（default / subtle / pill） | 本文 | base |
| `omi-code-block` | `language`、`filename` | コード、`header`、`source` | base、header、pre、code |
| `omi-avatar` | `size`（sm / md / lg） | img | base |
| `omi-icon` | `name`（github / x / linkedin / rss / speakerdeck / star / rocket / open-book / setting / approve-check） | — | — |
| `omi-icon-button` | `size`（sm / md / lg） | a または button | — |
| `omi-background` | `mode`（fixed / contained） | — | base |
| `omi-clock` | `time-zone` / `timeZone`、`label`、`datetime` | — | base |
| `omi-theme-toggle` | `theme`（light / dark）、`label` | — | base |
| `omi-navigation` | `aria-label` | a | base |
| `omi-header` | — | `meta`、`navigation`、`actions` | base、meta、navigation、actions |
| `omi-footer` | — | 本文、`build`、`links` | base、build、copyright、links |
| `omi-contact-panel` | — | 本文、`eyebrow`、`heading`、`actions` | base、actions |
| `omi-content-row` | `size`（md / sm）、`arrow` | 本文、`index`、`meta`、`heading`、`description`、`tags` | base、content |
| `omi-media-cover` | `size`（sm / md / lg / detail）、`placeholder` | img、`index`、`label` | base、image |
| `omi-media-card` | `variant`（work / featured / compact） | 本文、`cover`、`heading`、`description`、`meta`、`action` | base、info、meta |
| `omi-tag-list` | `size`（sm / md / lg） | ol または ul | — |
| `omi-page-heading` | `variant`（page / article） | 本文、`eyebrow`、`meta`、`heading`、`tags`、`actions` | base |
| `omi-section-heading` | `number`、`variant`（line / simple） | 見出し、`actions` | base |
| `omi-profile-header` | `layout`（center / split） | 本文、`avatar`、`details`、`eyebrow`、`heading`、`subtitle`、`description`、`actions`、`footer` | base、portrait、copy |
| `omi-detail-row` | `variant`（stack / inline） | 本文、`label`、`meta` | base、content |
| `omi-timeline` | — | ol または ul（各liにTimelineItem） | base |
| `omi-timeline-item` | — | 本文、`heading`、`badge`、`meta` | base |
| `omi-pagination` | `aria-label` | `previous`、`next` | base |
| `omi-table-of-contents` | `aria-label` | 同ページへの a | base |
| `omi-site-title` | `cursor` | サイト名、`prefix` | base、name、cursor |
| `omi-button` | `variant`（primary / secondary） | a または button | — |
| `omi-card-grid` | — | カード | base |
| `omi-steps` | — | ol | — |
| `omi-tabs` | `selected-index` / `selectedIndex`、`aria-label` | `tab`（button）、`panel` | tablist、panels |
| `omi-reveal` | — | 本文 | — |

- `omi-chip` は `href` 未指定でタグ、空文字を含む指定ありでネイティブリンクになります。`chip.href = null` でタグに戻ります。`disabled` はHTMLの真偽属性です。
- `omi-callout` の `label = null` は種類に応じた既定ラベルに戻します。空文字はラベルを省略します。名前付きslotでラベルを指定できます。
- `omi-card` の `heading-level` は `1`〜`6` の1桁です。それ以外の値では `h2` で描画します。
- `omi-code-block` は渡されたテキストやハイライト済みの内容を表示します。事前生成されたHTMLの場合は `<pre slot="source" tabindex="0">` を渡せます。
- `omi-button` はネイティブのリンクまたはボタンを直接受け取ります。フォームの送信なども利用側の要素が管理します。
- `omi-card-grid` は `--omi-card-grid-min-width` と `--omi-card-grid-gap` でカラムの最小幅と間隔を調整できます。
- `omi-tabs` は同じ順番の `tab` と `panel` を対応付けます。選択位置は0始まりで、ユーザーが選択を変更すると `tab-change`（`detail.selectedIndex`）を送ります。
- `omi-theme-toggle` は `theme-change` イベント（`detail.theme`）を送ります。テーマの適用・永続化は利用側の責務です。
- `omi-table-of-contents` は同じページへのハッシュリンクを直接受け取り、スクロールに応じて `aria-current="location"` を更新します。

Litの更新後にDOMを参照する場合は `updateComplete` を待ちます。`elements` はSSR時にもimportでき、タグの登録は各ブラウザWindowで行います。iframeは自身のモジュールからクラスを読み込みます。

### 既存サイトの移行

旧 `styles.css` のimportは `tokens.css` に変更します。旧CSSユーティリティ（`.omi-prose`、`.omi-type-*`、`.omi-bg-*` など）は配布していません。アプリ固有のスタイルは利用側で定義してください。コードハイライトやOG画像生成で旧 `tokens.json` を読んでいた箇所は、`tokens.css` の対応するテーマのCSS変数を参照してください。旧部品クラスやStarlightのアダプターは、Web Componentsかアプリ側のスタイルへ移行します。

ポートフォリオサイト（noa4021j.github.io）の部品は以下の組み合わせに移行できます。

| 旧Astroコンポーネント | Web Components |
|---|---|
| Header | Header + Navigation + Clock + ThemeToggle |
| Footer | Footer + IconButton + Icon |
| ContactBand | ContactPanel + Chip |
| PostCard | ContentRow + TagList + Chip |
| WorkCard | MediaCard + MediaCover |
| SocialIcon | IconButton + Icon |
| TagList | TagList + Chip |

Astroなどの静的サイトでは、リンク・見出し・画像をslotのネイティブHTMLとして渡すと、カスタム要素の登録前も内容が残ります。カードをリンクにする場合は外側のaで囲み、内部に別のリンクをネストしないでください。ページのデータ取得・ルーティング・テーマ永続化・Markdown処理・ページ全体の配置はアプリ側で行います。

knowledge-baseでは、Starlightのページ枠・サイトタイトル・ヘッダーリンク・ページ見出し・ページ送りを上書きし、Background、SiteTitle、Button、PageHeading、Paginationを利用できます。MarkdownのCalloutは生成済みHTMLをCalloutへ変換します。検索・サイドバー階層・目次・Expressive Codeなどのドキュメント機能は利用側の責務です。コードの配色には共通トークンを利用します。
