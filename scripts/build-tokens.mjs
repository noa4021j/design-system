/**
 * tokens.json (W3C DTCG) -> dist/tokens.css
 *
 * トークンの正は tokens.json。CSS は生成物であり手で編集しない。
 * `--check` を付けると生成せず、既存の dist/tokens.css との差分だけを見る。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tokens = JSON.parse(fs.readFileSync(path.join(root, 'tokens.json'), 'utf8'));
const outPath = path.join(root, 'dist', 'tokens.css');

const val = node => node.$value;

/** rgba(1,2,3,0.4) -> rgba(1, 2, 3, 0.4) — CSS 側の表記に揃える */
const color = v => String(v).replace(/,(?!\s)/g, ', ');

/** camelCase -> kebab-case */
const kebab = s => s.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`);

/** フォントファミリ配列 -> CSS。空白を含む名前だけ引用符で囲む */
const fontFamily = list =>
	list.map(f => (/\s/.test(f) ? `"${f}"` : f)).join(', ');

/** DTCG 参照 {color.light.shadowSoft} -> var(--shadow-soft) */
const ref = v => {
	const m = /^\{([^}]+)\}$/.exec(v);
	if (!m) return v;
	const leaf = m[1].split('.').pop();
	return `var(--${leaf === 'body' ? 'body-c' : kebab(leaf)})`;
};

const shadow = ({ offsetX, offsetY, blur, color: c }) =>
	`${offsetX === '0px' ? '0' : offsetX} ${offsetY} ${blur} ${ref(c)}`;

/** 150ms -> 0.15s */
const duration = v => `${parseFloat(v) / 1000}s`;

const cubicBezier = v => `cubic-bezier(${v.join(', ')})`;

/**
 * 色トークン名の例外。tokens.json の `body` は CSS 側で `--body` にすると
 * Tailwind の `--color-body` 等と紛らわしいため `--body-c` を使っている。
 */
const colorVarName = key => (key === 'body' ? 'body-c' : kebab(key));

const lines = [];
const push = s => lines.push(s);
const group = label => {
	push('');
	push(`  /* ${label} */`);
};

push('/* ============================================================');
push('   noa4021j design system — design tokens (CSS custom properties)');
push('   Generated from tokens.json (W3C DTCG). Do not hand-edit values;');
push('   edit tokens.json and regenerate with `pnpm build`.');
push('   Theme switching: set data-theme="dark" on <html> or a wrapper.');
push('   ============================================================ */');
push('');
push(':root {');

// --- font ---
push('  /* font */');
push(`  --font-sans: ${fontFamily(val(tokens.font.family.sans))};`);
push(`  --font-mono: ${fontFamily(val(tokens.font.family.mono))};`);
push('');
for (const [k, v] of Object.entries(tokens.font.size)) push(`  --text-${kebab(k)}: ${val(v)};`);
push('');
for (const [k, v] of Object.entries(tokens.font.lineHeight)) push(`  --leading-${kebab(k)}: ${val(v)};`);
push('');
for (const [k, v] of Object.entries(tokens.font.letterSpacing)) push(`  --tracking-${kebab(k)}: ${val(v)};`);

// --- color (light) ---
group('color (light)');
for (const [k, v] of Object.entries(tokens.color.light)) {
	if (k.startsWith('$')) continue;
	push(`  --${colorVarName(k)}: ${color(val(v))};`);
}
push(`  --grain-op: ${val(tokens.effect.grainOpacity.light)};`);

// --- code ---
group('code block (light)');
for (const [k, v] of Object.entries(tokens.color.code.light)) {
	if (k.startsWith('$')) continue;
	push(`  --code-${kebab(k)}: ${color(val(v))};`);
}

// --- space ---
group('space');
for (const [k, v] of Object.entries(tokens.space)) push(`  --space-${k}: ${val(v)};`);

// --- layout ---
group('layout');
push(`  --content-max: ${val(tokens.layout.contentMaxWidth)};`);
push(`  --prose-max: ${val(tokens.layout.proseMaxWidth)};`);

// --- radius ---
group('radius');
for (const [k, v] of Object.entries(tokens.radius)) push(`  --radius-${kebab(k)}: ${val(v)};`);

// --- elevation ---
group('elevation');
for (const [k, v] of Object.entries(tokens.elevation)) push(`  --elev-${kebab(k)}: ${shadow(val(v))};`);

// --- motion ---
group('motion');
push(`  --ease-out: ${cubicBezier(val(tokens.motion.easing.out))};`);
for (const [k, v] of Object.entries(tokens.motion.duration)) push(`  --dur-${kebab(k)}: ${duration(val(v))};`);

// --- effects ---
// motion.revealDistance / motion.staggerStep はCSS変数として使わず
// （JS・インラインスタイル側で参照）、ここでは出力しない。
group('effects');
push(`  --grid-size: ${val(tokens.effect.grid.size)};`);
push(`  --nav-blur: ${val(tokens.effect.navBlur)};`);
push('}');

// --- dark ---
push('');
push('[data-theme="dark"] {');
for (const [k, v] of Object.entries(tokens.color.dark)) {
	if (k.startsWith('$')) continue;
	push(`  --${colorVarName(k)}: ${color(val(v))};`);
}
push(`  --grain-op: ${val(tokens.effect.grainOpacity.dark)};`);
push('');
push('  /* code block (dark) */');
for (const [k, v] of Object.entries(tokens.color.code.dark)) {
	if (k.startsWith('$')) continue;
	push(`  --code-${kebab(k)}: ${color(val(v))};`);
}
push('}');

// --- shared keyframes ---
push('');
push('/* Shared keyframes / animation utilities */');
push('@keyframes fadeUp {');
push(`  from { opacity: 0; transform: translateY(${val(tokens.motion.revealDistance)}); }`);
push('  to { opacity: 1; transform: translateY(0); }');
push('}');
push('@keyframes blink {');
push('  0%, 49% { opacity: 1; }');
push('  50%, 100% { opacity: 0; }');
push('}');
push('.fade-in { animation: fadeUp var(--dur-reveal) var(--ease-out) both; }');
push('.cursor { animation: blink 1.1s step-start infinite; }');
push('.reveal {');
push('  opacity: 0;');
push('  transform: translateY(22px);');
push('  transition: opacity var(--dur-reveal) var(--ease-out), transform var(--dur-reveal) var(--ease-out);');
push('}');
push('.reveal.on { opacity: 1; transform: none; }');

const css = lines.join('\n') + '\n';

if (process.argv.includes('--check')) {
	const current = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : '';
	if (current === css) {
		console.log('tokens.css is up to date.');
	} else {
		console.error('tokens.css is stale. Run `pnpm build`.');
		process.exit(1);
	}
} else {
	fs.mkdirSync(path.dirname(outPath), { recursive: true });
	fs.writeFileSync(outPath, css, 'utf8');
	console.log(`Wrote ${path.relative(root, outPath)} (${lines.length} lines)`);
}
