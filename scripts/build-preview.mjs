/**
 * tokens.json + src/*.css -> preview/index.html
 *
 * デザインシステムの定義を網羅した単一HTMLを出力する。
 * ビルドツールもサーバーも要らず、ファイルを開くだけで確認できる。
 * 見本はすべて tokens.json から生成するため、トークンを変えれば
 * プレビューも追従する。値をハードコードしない。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const tokens = JSON.parse(read('tokens.json'));

const val = (n) => n.$value;
const desc = (n) => n.$description ?? '';
const kebab = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const entries = (o) => Object.entries(o).filter(([k]) => !k.startsWith('$'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const varName = (k) => (k === 'body' ? 'body-c' : kebab(k));

/* ---------- セクション生成 ---------- */

const swatches = (obj, prefix = '') =>
	entries(obj)
		.map(([k, v]) => {
			const name = `--${prefix}${varName(k)}`;
			return `<div class="sw">
  <span class="sw-chip" style="background: var(${name})"></span>
  <code>${name}</code>
  ${desc(v) ? `<small>${esc(desc(v))}</small>` : ''}
</div>`;
		})
		.join('\n');

const typeScale = entries(tokens.font.size)
	.map(
		([k, v]) => `<div class="row">
  <code>--text-${kebab(k)}</code>
  <span class="row-val">${val(v)}</span>
  <span style="font-size: var(--text-${kebab(k)})">見出しと本文 Aa 123</span>
  <small>${esc(desc(v))}</small>
</div>`
	)
	.join('\n');

const metrics = (obj, prefix, unit = '') =>
	entries(obj)
		.map(
			([k, v]) => `<div class="row">
  <code>--${prefix}${kebab(k)}</code>
  <span class="row-val">${val(v)}${unit}</span>
</div>`
		)
		.join('\n');

const spaceScale = entries(tokens.space)
	.map(
		([k, v]) => `<div class="row">
  <code>--space-${k}</code>
  <span class="row-val">${val(v)}</span>
  <span class="bar" style="width: var(--space-${k})"></span>
</div>`
	)
	.join('\n');

const radii = entries(tokens.radius)
	.map(
		([k, v]) => `<div class="sw">
  <span class="sw-chip sw-solid" style="border-radius: var(--radius-${k})"></span>
  <code>--radius-${k}</code>
  <small>${val(v)} — ${esc(desc(v))}</small>
</div>`
	)
	.join('\n');

const elevations = entries(tokens.elevation)
	.map(
		([k, v]) => `<div class="sw">
  <span class="sw-chip sw-card" style="box-shadow: var(--elev-${kebab(k)})"></span>
  <code>--elev-${kebab(k)}</code>
  <small>${esc(desc(v))}</small>
</div>`
	)
	.join('\n');

const fontRow = entries(tokens.font.family)
	.map(
		([k, v]) => `<div class="row">
  <code>--font-${k}</code>
  <span style="font-family: var(--font-${k})">The quick brown fox — 世界観をつくる書体 0123</span>
  <small>${esc(desc(v))}</small>
</div>`
	)
	.join('\n');

/* ---------- HTML ---------- */

const html = `<!doctype html>
<html lang="ja" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>~/noa4021j design-system_</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=IBM+Plex+Sans+JP:wght@400;500;600;700&display=swap">
<style>
${read('dist/tokens.css')}
${read('src/content.css')}
${read('src/components.css')}
${read('src/decor.css')}
</style>
<style>
/* プレビュー自身のレイアウト。デザインシステムの一部ではない */
* { box-sizing: border-box; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--body-c);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  transition: background-color .35s ease, color .35s ease;
}
body::before {
  content: ""; position: fixed; inset: 0 0 auto 0; height: 900px; pointer-events: none; z-index: 0;
  background-image:
    radial-gradient(60% 55% at 34% 0%, var(--glow-a), transparent 70%),
    radial-gradient(42% 50% at 88% 4%, var(--glow-b), transparent 70%),
    linear-gradient(var(--grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, var(--grid-size) var(--grid-size), var(--grid-size) var(--grid-size);
  mask-image: linear-gradient(to bottom, black 0%, transparent 72%);
}
body::after {
  content: ""; position: fixed; inset: 0; pointer-events: none; z-index: 40;
  opacity: var(--grain-op);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E");
}
header {
  position: sticky; top: 0; z-index: 30;
  background: var(--nav-bg); backdrop-filter: blur(var(--nav-blur));
  border-bottom: 1px solid var(--line);
}
.hd { max-width: 1080px; margin: 0 auto; padding: var(--space-4) var(--space-8); display: flex; align-items: center; justify-content: space-between; }
.brand { font-family: var(--font-mono); font-weight: 600; font-size: 15px; color: var(--ink); }
.brand em { font-style: normal; color: var(--accent); }
main { position: relative; z-index: 1; max-width: 1080px; margin: 0 auto; padding: var(--space-12) var(--space-8) var(--space-22); }
section { margin-top: var(--space-22); }
section:first-of-type { margin-top: 0; }
.eyebrow { font-family: var(--font-mono); font-size: var(--text-meta); font-weight: 600; letter-spacing: var(--tracking-eyebrow); color: var(--muted); text-transform: uppercase; margin: 0; }
.eyebrow span { color: var(--accent); }
h2.t { font-size: var(--text-h2); color: var(--ink); margin: var(--space-3) 0 var(--space-6); letter-spacing: var(--tracking-heading); }
h3.t { font-family: var(--font-mono); font-size: var(--text-h3); color: var(--ink); margin: var(--space-8) 0 var(--space-4); }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: var(--space-4); }
.sw { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.sw-chip { display: block; height: 52px; border-radius: var(--radius-md); border: 1px solid var(--line); }
.sw-solid { background: var(--accent); border: 0; }
.sw-card { background: var(--card); border: 1px solid var(--line-soft); }
.sw code, .row code { font-family: var(--font-mono); font-size: var(--text-micro); color: var(--sub); }
.sw small, .row small { font-size: var(--text-micro); color: var(--faint); line-height: 1.5; }
.row { display: grid; grid-template-columns: 9rem 5rem 1fr; gap: var(--space-4); align-items: baseline; padding-block: var(--space-2); border-bottom: 1px solid var(--line-soft); }
.row small { grid-column: 3; }
.row-val { font-family: var(--font-mono); font-size: var(--text-micro); color: var(--faint); }
.bar { display: block; height: 12px; background: var(--accent); border-radius: var(--radius-sm); }
.stack { display: flex; flex-direction: column; gap: var(--space-4); }
.inline { display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: center; }
.note { font-size: var(--text-ui); color: var(--sub); line-height: var(--leading-ui); margin: 0 0 var(--space-5); max-width: var(--prose-max); }
.toggle { font-family: var(--font-mono); font-size: var(--text-meta); color: var(--muted); background: var(--chip); border: 1px solid var(--line); border-radius: var(--radius-pill); padding: 7px 15px; cursor: pointer; }
.toggle:hover { border-color: var(--accent); color: var(--accent); }
</style>
</head>
<body>
<header>
  <div class="hd">
    <span class="brand">~/noa4021j <em>design-system</em><em class="cursor">_</em></span>
    <button class="toggle" id="t">theme</button>
  </div>
</header>

<main>

<section>
  <p class="eyebrow"><span>00</span> — Principles</p>
  <h2 class="t">静かなターミナル、紙の質感。</h2>
  <div class="grid">
    <div class="noa-card"><p class="noa-card__title">Mono is the voice</p><p class="note" style="margin:8px 0 0">ブランド・ナビ・ラベル・メタ情報はすべて JetBrains Mono。本文は IBM Plex Sans JP。</p></div>
    <div class="noa-card"><p class="noa-card__title">Achromatic + one slate</p><p class="note" style="margin:8px 0 0">無彩色の階調に、アクセントはスレートブルーグレー1色。強調は色ではなく階調とウェイトで作る。</p></div>
    <div class="noa-card"><p class="noa-card__title">Less, but crafted</p><p class="note" style="margin:8px 0 0">余白は広く、動きは控えめに深く。質感は感じるか感じないかの境界に置く。</p></div>
  </div>
</section>

<section>
  <p class="eyebrow"><span>01</span> — Color</p>
  <h2 class="t">カラートークン</h2>
  <p class="note">セマンティックトークンのみを使う。生の HEX をコンポーネントに書かない。右上のトグルでダークの値を確認できる。</p>
  <h3 class="t">面・文字・罫線</h3>
  <div class="grid">
${swatches(tokens.color.light)}
  </div>
  <h3 class="t">コードブロック</h3>
  <div class="grid">
${swatches(tokens.color.code.light, 'code-')}
  </div>
</section>

<section>
  <p class="eyebrow"><span>02</span> — Typography</p>
  <h2 class="t">書体とスケール</h2>
  <div class="stack">
${fontRow}
  </div>
  <h3 class="t">サイズ</h3>
  <div class="stack">
${typeScale}
  </div>
  <h3 class="t">行間</h3>
  <div class="stack">
${metrics(tokens.font.lineHeight, 'leading-')}
  </div>
  <h3 class="t">字間</h3>
  <div class="stack">
${metrics(tokens.font.letterSpacing, 'tracking-')}
  </div>
</section>

<section>
  <p class="eyebrow"><span>03</span> — Layout</p>
  <h2 class="t">余白と寸法</h2>
  <div class="stack">
${spaceScale}
  </div>
  <h3 class="t">レイアウト幅</h3>
  <div class="stack">
${metrics(tokens.layout, '')}
  </div>
</section>

<section>
  <p class="eyebrow"><span>04</span> — Surface &amp; Motion</p>
  <h2 class="t">角丸・影・モーション</h2>
  <h3 class="t">Radius</h3>
  <div class="grid">
${radii}
  </div>
  <h3 class="t">Elevation</h3>
  <div class="grid">
${elevations}
  </div>
  <h3 class="t">Motion</h3>
  <div class="stack">
${metrics(tokens.motion.duration, 'dur-')}
  </div>
</section>

<section>
  <p class="eyebrow"><span>05</span> — Components</p>
  <h2 class="t">コンポーネント</h2>

  <h3 class="t">Callout</h3>
  <div class="stack">
    <div class="noa-callout"><span class="noa-callout__label">NOTE</span><p class="noa-callout__body">補足情報。文脈を補うが読み飛ばしても支障がないもの。</p></div>
    <div class="noa-callout noa-callout--tip"><span class="noa-callout__label">TIP</span><p class="noa-callout__body">知っていると効率が上がる小技。</p></div>
    <div class="noa-callout noa-callout--warn"><span class="noa-callout__label">WARN</span><p class="noa-callout__body">見落とすと問題が起きること。</p></div>
    <div class="noa-callout noa-callout--danger"><span class="noa-callout__label">DANGER</span><p class="noa-callout__body">データ損失や不可逆な操作につながること。</p></div>
  </div>

  <h3 class="t">Badge / Chip</h3>
  <div class="inline">
    <span class="noa-badge">登壇</span>
    <span class="noa-badge">寄稿</span>
    <a class="noa-chip" href="#">astro</a>
    <a class="noa-chip" href="#">swift</a>
    <a class="noa-chip" href="#">design-system</a>
  </div>

  <h3 class="t">Card</h3>
  <div class="grid">
    <div class="noa-card"><p class="noa-card__title">SummaryCard の見出し</p><p class="note" style="margin:8px 0 0">accent ダッシュ付き bullet を続ける。</p></div>
    <div class="noa-card"><p class="noa-card__title">もう1枚</p><p class="note" style="margin:8px 0 0">枠は line-soft、地は chip、角丸は lg。</p></div>
  </div>

  <h3 class="t">CodeBlock</h3>
  <div class="noa-codeblock">
    <div class="noa-codeblock__header">greet.ts</div>
    <pre><code><span style="color:var(--code-keyword)">const</span><span style="color:var(--code-text)"> greet = (name</span><span style="color:var(--code-meta)">: string</span><span style="color:var(--code-text)">) </span><span style="color:var(--code-keyword)">=&gt;</span><span style="color:var(--code-text)"> </span><span style="color:var(--code-string)">\`Hello!\`</span><span style="color:var(--code-text)">;</span>
<span style="color:var(--code-comment)">// コメント。地・文字色ともテーマで切り替わる</span></code></pre>
  </div>
</section>

<section>
  <p class="eyebrow"><span>06</span> — Content</p>
  <h2 class="t">本文組版</h2>
  <p class="note"><code>.noa-prose</code> を付けた要素の子孫に適用される。土台の余白は利用側の組版レイヤーが供給する前提。</p>
  <div class="noa-prose noa-card" style="padding: var(--space-6)">
    <h2 style="margin-top:0">見出しレベル2</h2>
    <p>段落はこのように表示される。<strong>強調</strong>、<a href="#">リンク</a>、<code>インラインコード</code> を文中に混ぜるとこうなる。</p>
    <h3>見出しレベル3</h3>
    <ul><li>箇条書きの項目</li><li>もう1つの項目</li></ul>
    <blockquote><p>引用ブロック。左3px の accent ボーダー。</p></blockquote>
    <table>
      <thead><tr><th>項目</th><th>内容</th></tr></thead>
      <tbody><tr><td>OS</td><td>試して理解 Linuxのしくみ</td></tr><tr><td>Network</td><td>マスタリングTCP/IP</td></tr></tbody>
    </table>
    <hr>
    <p>区切り線のあとの段落。</p>
  </div>
</section>

<section>
  <p class="eyebrow"><span>07</span> — Decoration</p>
  <h2 class="t">背景装飾</h2>
  <p class="note">ページ全体の背景にも同じ意匠を使っている。グリッド・グロー・グレインの3層。</p>
  <div class="grid">
    <div class="sw"><span class="sw-chip noa-bg-grid"></span><code>.noa-bg-grid</code></div>
    <div class="sw"><span class="sw-chip noa-bg-glow-a"></span><code>.noa-bg-glow-a</code></div>
    <div class="sw"><span class="sw-chip noa-bg-glow-b"></span><code>.noa-bg-glow-b</code></div>
    <div class="sw"><span class="sw-chip noa-bg-stripes"></span><code>.noa-bg-stripes</code></div>
  </div>
</section>

</main>

<script>
  const r = document.documentElement;
  const saved = localStorage.getItem('noa-preview-theme');
  if (saved) r.dataset.theme = saved;
  else if (matchMedia('(prefers-color-scheme: dark)').matches) r.dataset.theme = 'dark';
  document.getElementById('t').addEventListener('click', () => {
    r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('noa-preview-theme', r.dataset.theme);
  });
</script>
</body>
</html>
`;

const out = path.join(root, 'preview', 'index.html');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html, 'utf8');
console.log(`Wrote ${path.relative(root, out)}`);
