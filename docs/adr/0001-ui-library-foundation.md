# ADR 0001: omiのUIライブラリ基盤にLitを選定する

日付: 2026-11-22  
状態: 採用。ユーザー承認によりLitへの実装移行を進める。

## 決定

コンポーネント実装にLitの安定版、記述言語にTypeScript、表示・検討環境にStorybookのWeb Components用構成を選定する。StoryはCSF形式の`*.stories.ts`にLitの`html`テンプレートで記述する。

Svelte CSFはStoryの記述形式であり、UIライブラリを実装するランタイムではない。本体の候補としてはSvelte Custom Elementsを比較し、Storyの記述形式は別に評価する。Svelte CSFだけをLitの代替として比較しない。

この判断は公式資料・公開リポジトリ・現行コードを確認した設計上の評価である。各候補を同じ部品に実装した性能測定や、移行後のブラウザ検証は行っていない。

## 目的と評価基準

Bootstrap 5のように、利用先がスタイルと必要なJavaScriptを読み込み、部品を組み合わせて画面を作れるライブラリを目指す。既に合意したWeb Componentsの共通配布を前提とし、React・Svelteごとに部品本体を二重実装しない。

次の順序で評価する。

1. OSSが継続的に保守されていること。運営母体、利用実績、リリース・修正の活動を確認する。
2. 部品が増えても、属性同期・DOM更新・公開型の重複管理を増やさないこと。
3. 配布先のフレームワーク更新と、ライブラリの更新をできるだけ独立させられること。
4. ビルド・型・ドキュメント・ブラウザ検証を、一般的な道具で継続できること。
5. HTMLの構造が読み取れる記述、コロケーション、テーマの検討ができること。

専任人数・年間予算・将来の修正速度は、今回の確認範囲では各候補を同じ条件で比較できない。Stars、ダウンロード数、最新コミット日だけで保守能力の順位を付けない。

## 本体の候補比較

以下の適合度と維持負担は、omiの要件に対する判断である。

| 候補 | 強み | omiで引き受ける維持負担 | 結論 |
|---|---|---|---|
| **Lit** | Custom Elementsを直接実装する基底クラス。宣言的なHTML、属性同期、更新処理を提供する | Litのランタイム依存、TypeScript・ビルド・APIメタデータの設定を維持する | **第一候補**。部品の実装と道具の構成を必要な範囲に絞れる |
| **Stencil** | UIライブラリ用のコンパイラ。型、複数の出力、フレームワーク用ラッパー、ドキュメント生成をまとめられる | 専用コンパイラと出力ターゲットの設定・更新に追従する | **第二候補**。各フレームワーク専用パッケージの生成が主目的になれば優先度が上がる |
| **Svelte Custom Elements** | HTML主体のSFC。StoryもSvelte形式に統一できる | SvelteコンパイラとCustom Elementラッパー、通常のSvelteとDOMのslotなどの意味の違いを理解・検証する | 実現可能。Svelte資産や熟練したチームがある場合に有力 |
| **Vue Custom Elements** | SFCとVueの開発環境を使い、Custom Elementsを出力できる | VueランタイムとCustom Elementモードのビルドを維持する | Vue資産を共通化する場合に有力。今回の要件では追加の採用理由が少ない |
| **FAST Element** | Web Componentsを直接拡張し、テンプレートと属性同期を提供する | FASTのテンプレート・リアクティビティ・開発環境を維持する | 実現可能。Fluent/FAST系との共通化が必要なら再評価する |
| **ネイティブAPIによる自作** | ランタイム依存を持たず、細部まで制御できる | 属性同期、描画、登録前の値、DOMのライフサイクルを自前で維持する | 部品数とインタラクションの増加に伴う維持負担が大きく、拡張の基盤には選ばない |

根拠: [Litのプロパティ管理](https://lit.dev/docs/components/properties/)、[Stencilの位置付け](https://stenciljs.com/docs/introduction)、[Svelte Custom Elements](https://svelte.dev/docs/svelte/custom-elements)、[Vue Custom Elements](https://vuejs.org/guide/extras/web-components)、[FASTの位置付け](https://fast.design/docs/3.x/introduction/)。

SvelteもLitも更新をまとめて非同期に反映する。非同期更新だけをSvelteの不採用理由にはしていない。Svelteの通常コンポーネントとCustom Elementsでは、slotやcontextの扱いなどに違いがあり、その境界を公開APIとして設計する必要がある。

Reactを部品本体の唯一の実装にする案は、既定のWeb Components共通配布に追加の変換・ラッパーが必要になるため、今回の主候補に含めない。Reactは利用側として扱う。

## Litを選ぶ理由と残るリスク

### 総保守負担

現行コードでは各部品が属性のgetter/setter、属性変更時のDOM更新、要素の差し替えを実装し、共通基底クラスが登録前のプロパティ値などを扱っている。Litへこれらの共通処理を任せ、omi側は公開APIと部品の振る舞いに集中する。

Stencilの出力・型・ラッパー生成は強みである。ただし今回の共通APIはカスタム要素そのものであり、React・Vue・Angularごとのネイティブ部品を別々に配布する要件はない。そのため、TypeScriptの標準的なビルドとLitの組み合わせを選ぶ。既存の部品が少ないことだけを理由にしていない。

### OSSの継続性

Litは2025年にOpenJS Foundationへの移管と、Google・Adobe・Reddit・独立メンバーによる運営体制を発表した。ただし現在の財団一覧ではIncubationに掲載されている。財団への移管を、常勤人員・予算・修正期限の保証として扱わない。

GitHub公開APIで確認したスナップショットは以下のとおり。モノレポ内の別パッケージのリリースと、本体のリリースを区別している。

| 候補 | 確認できた活動 | 読み取り方 |
|---|---|---|
| Lit | `lit@3.3.3`は2026-05-14。mainへの最新コミットは2026-11-05 | 保守は継続しているが、頻繁なリリースを前提にしない |
| Stencil | 安定版`v4.45.4`は2026-11-17 | リリース活動は活発。v5は公式資料でRelease candidateとされており、安定版の機能と混同しない |
| Svelte | `svelte@5.59.1`は2026-11-20 | 本体は活発。Custom Elementsの課題ごとの対応速度まで保証する情報ではない |
| Vue | 安定版`v3.5.46`は2026-11-20。`v3.6.0-rc.16`も同日 | 安定版と次期版の保守が続いている |
| FAST | リポジトリは未アーカイブ。2026-11-19に開発ツールのリリースを確認 | この情報だけでFAST Element本体のリリース頻度は評価しない |

LitではGitHub Releasesの更新が停滞し、2026年5月に解消した運用上の問題も報告されている。大企業での利用実績を、そのまま修正速度の保証とは考えない。

出典: [移管発表](https://lit.dev/blog/2025-10-14-openjs/)、[OpenJSの現在の掲載](https://openjsf.org/projects)、[Litのリリース](https://github.com/lit/lit/releases)、[更新停滞のIssue](https://github.com/lit/lit/issues/5326)、[Stencilのサポート方針](https://stenciljs.com/docs/v5/support-policy)、[Stencilのリリース](https://github.com/stenciljs/core/releases/tag/v4.45.4)、[Svelteのリリース](https://github.com/sveltejs/svelte/releases/tag/svelte%405.59.1)、[Vueのリリース](https://github.com/vuejs/core/releases/tag/v3.5.46)、[FASTのリリース](https://github.com/microsoft/fast/releases)。

## Storybookの選定

| 構成 | 得られるもの | 維持するもの | 判断 |
|---|---|---|---|
| **Web Components用Storybook + Lit CSF** | 実際に配布するタグをHTMLテンプレートで構成し、Controls・play検証と組み合わせる | Storybook、Vite、Lit | **採用** |
| Svelte用Storybook + Svelte CSF + Lit本体 | `<Story>...</Story>`形式で、配布するカスタム要素を表示できる | 上記に加え、SvelteのコンパイラとStory形式の統合 | 記法を必須条件にする場合に選ぶ |
| Svelte本体 + Svelte CSF | 部品もStoryもSvelte形式に統一できる | Svelte Custom Elementsの配布と検証 | 本体にSvelteを選んだ場合の自然な構成 |

今回の「タグで構造を確認する」はLitの`html`テンプレートで満たす。`<Story>`というラッパーの有無を、本体の技術選定の決定条件にはしない。

Svelte CSFの単独アドオンはStorybook本体への移行に伴いアーカイブされ、最後の単独リリースは5.1.5と案内されている。Svelte CSF全体が保守放棄されたと解釈しない。将来導入する場合は、その時点のStorybookに対応する統合方法を確認する。

根拠: [Web Components用Storybook](https://storybook.js.org/docs/get-started/frameworks/web-components-vite)、[Svelte CSFの公式案内](https://storybook.js.org/addons/@storybook/addon-svelte-csf)。

## 採用構成

初回のLit移行案を記録する。現行の構成は後述の改定を参照。

| 層 | 選定 |
|---|---|
| トークン | `src/tokens.json`を唯一の正本として維持 |
| 部品 | TypeScript + Lit。`src/components/{component}/`へ実装・CSS・Story・検証をコロケーション |
| 公開API | HTMLタグ、属性、DOMプロパティ、イベント、slot、CSS変数、CSS parts |
| 配布 | npm向けES Modules・型・CSS・JSON。部品単位のimportと一括登録を用意 |
| ブラウザからの直接利用 | Litなど必要なランタイムを含む、事前ビルド済みES Moduleを別途生成。npm用モジュールと用途を分ける |
| APIメタデータ | Custom Elements Manifest。対応するAnalyzerで属性・イベント・slotなどを記述し、ドキュメントへ接続 |
| カタログ | `@storybook/web-components-vite`、CSF、必要に応じてMDX。書体・配色・レイアウト比較も継続 |
| 利用例 | すべてStorybook向けの`src/examples/`へ集約し、パッケージの配布対象から除外 |
| 検証 | 実ブラウザでの部品の振る舞い・キーボード・アクセシビリティ・利用先の互換性検証 |

Custom Elements ManifestはAPIのメタデータであり、React/Svelte向けのすべての型やラッパーを自動的に生成するものではない。TypeScriptの宣言生成と、必要なフレームワーク向け型補助を別に扱う。

余白・組版・レイアウトなどはCSSとして供給し、振る舞いや構造を持つ部品にはWeb Componentsを使う。CSS単体の表示とShadow DOM内の意匠を両方供給する場合は、同じ部品CSSを入力にして二重定義を避ける。Shadow DOM内の任意の要素へ外側のCSSクラスが届くことはAPIにしない。

Litは完成したUI部品集ではなく、部品を実装する基盤である。フォーカス管理、フォーム参加、無効状態、キーボード操作、アクセシビリティの品質はomi側で設計・検証する。モーションと2D/3Dの追加は既定どおり後続の作業とする。

根拠: [Litの配布方針](https://lit.dev/docs/tools/publishing/)、[Custom Elements Manifest Analyzer](https://custom-elements-manifest.open-wc.org/analyzer/getting-started/)、[Litのテスト](https://lit.dev/docs/tools/testing/)。

## 移行時に確認すること

1. まず属性変更、slot、イベント、フォーカスを含む部品で検証し、続いてフォーム・ダイアログなどの振る舞いを持つ部品で基盤を確かめる。
2. 現行の`defineElements(view)`はWindowごとにクラスを作る独自APIである。Litのクラスを別Windowへそのまま登録できると仮定せず、iframe自身でのモジュール読込・登録を含め、公開する対応範囲を決定する。
3. SSR時の安全なimport、登録の再実行、登録前のプロパティ値、React/Svelteが所有するslot内容を検証する。SSRでimportできることと、内部DOMをサーバー描画できることを区別する。
4. `constructor.template`など自作ランタイムの内部形式に依存した検証を、公開されたDOM・振る舞いの検証へ置き換える。LitのStoryは文字列ではなくTemplateResultになるため、文字列の一致だけを互換性の判定にしない。
5. 既存の属性・slot・parts・トークンの互換性を確認する。公開APIを変更する場合は移行手順とバージョンを明示する。
6. 部品単体のimport、一括登録、ブラウザ向けビルド、配布内容にStoryや開発用依存が混入しないことを確認する。

2026-11-22追記: 採用承認後、部品のLit/TypeScript化、StoryのLitテンプレート化、CEM・型・ブラウザバンドルのビルド、利用例のStorybookへの集約、実ブラウザ検証設定を実装した。`defineElements(otherWindow)`は別Window内でのモジュール読込へ変更し、0.3として記録する。依存取得がネットワーク環境により阻まれているため、ビルド・全体型検査・実ブラウザ検証の完了は別途確認する。

2026-11-23の再検証では、旧版と照合して`omi-chip`の`href`解除、`omi-callout`のラベル解除、`omi-card`の見出しレベルの判定を修正し、ブラウザ検証項目に加えた。トークンとCSSの生成物の一致、トークンと基礎スタイルのテスト6件、TypeScript構文検査を確認した。npmレジストリーの名前解決に失敗し、オフラインキャッシュにも依存が揃っていないため、LitとStorybookのビルド、全体型検査、ブラウザテスト、配布パッケージの検証が残る。

## 構成の改定

2026-11-23。Litを共通実装として、部品ごとの公開入口、MDXの導入・Foundations、Storybookの利用例を配置する。配布CSSは `src/styles.css` をトークンの正本とし、組版・装飾・文字の役割を同じ公開入口にまとめる。Shadow DOM用CSSは部品に同居させる。

Viteで配布JSを生成し、単一の `tsconfig.json` で配布用の型を生成する。テストにはVitestのNode環境とBrowser Modeを使う。Storybookの部品説明とControlsは各Storyに記載し、共通タグの登録は利用側が行う。旧CSS公開パスとJSONを使う既存サイトは `styles.css` に合わせて移行する。

### 2026-12-24の改定

`src/tokens.css` をデザイントークンの正本とし、組版・装飾などのCSSクラスは `src/docs/example-styles.css` へ移動して配布対象外とする。デザイン仕様のMDXと比較用の見本は `src/docs/foundations/` に集約し、`src/docs/overview.mdx` を概要とする。

コンポーネントの公開APIはカスタムHTMLタグ・属性・プロパティ・slot・イベント・CSS partsとする。npmパッケージのルートから `defineElements()` を公開し、従来の `/elements` と部品単位の入口も維持する。利用側は `tokens.css` を読み込み、タグを登録して使う。Tailwind CSSには依存しない。

部品のリアクティブプロパティと内部状態はLitの標準デコレーター（`@property`・`@state`）と`accessor`で定義し、属性値の検証・即時同期が必要な箇所のみ`static properties`と独自のgetter/setterを残す。Shadow DOMのスタイルは`*.styles.ts`のLit `css`テンプレートで定義する。`?inline`によるCSS文字列の読み込みは使用しない。共通スタイルは部品内から参照し、グローバルなリセットとして配布しない。タグの登録は従来どおり`defineElements()`で明示的に行う。

型定義はコンポーネントのクラスと`HTMLElementTagNameMap`を正本とし、固有の値型とともにTypeScriptの`tsc --emitDeclarationOnly`で生成して配布する。Material Webと同様に、ReactのJSXやSvelteのテンプレートの型拡張は利用側の責務とする。フレームワーク固有の型宣言、重複する属性インターフェース、クラスの型エイリアスは配布しない。

### テスト方針の改定（2026-12-24）

コンポーネント単位の見た目の検証は Storybook の Story を対象とした VRT、見た目だけでは確認できない動作の検証は Storybook の `play` に集約する。部品固有の Vitest テストファイル、独立したブラウザテスト、独自のテストランナーは設けない。パッケージの公開APIとSSR互換性は Vitest の Node 環境で検証し、アクセシビリティは Storybook の A11y アドオンで確認する。Storybook 公式の Vitest アドオン（`@storybook/addon-vitest`）と Playwright の Chromium を使用して、Story を直接テストとして実行する。VRT は Vitest Browser Mode の `toMatchScreenshot`（実験的API）を共通の Storybook `afterEach` から呼び出して検証し、基準画像は Git で管理する。CLIのテストでは Light / Dark の両モードを比較する。トークン全組み合わせのコントラスト計算、iframe固有のタグ登録、Chromium以外のブラウザの個別テストは設けない。Chromatic などの外部サービスやアカウントには依存しない。

## 再検討する条件

- Angularなども含め、各フレームワーク向けのネイティブな部品パッケージを継続的に生成する必要が出た場合はStencilを再評価する。
- Svelteで作られた既存資産の再利用や、チームのSvelte熟練度が保守負担を大きく下げる場合はSvelte Custom Elementsを再評価する。
- BootstrapのクラスAPIそのものとの互換性や、JavaScript未読込時にも全UIが完成していることが必須になった場合は、CSS主体・Light DOM主体の配布を再設計する。
- Litの実際の修正・リリース対応が必要な水準を満たさなくなった場合は、安定版の継続利用、内部実装の置換、依存の見直しを検討する。公開APIをDOM標準で定めることは影響を抑えるが、内部実装の置換作業自体をなくすものではない。
