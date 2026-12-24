const samples = {
  display: '考えを、かたちに。',
  title: '仕組みをつくる、知識をつなぐ。',
  heading: '設計を言葉にする',
  body: '日々の小さな発見から、プロダクトを支える設計まで。読み手の理解を助けるために、言葉と余白を整える。',
  ui: '記事を検索する / Search articles',
  label: '設計の記録 · 公開中',
  meta: 'NOV 22, 2026 / 0123456789',
  code: 'const theme = "omi"; // 設計を共有する',
};

export function Typography() {
  const style = getComputedStyle(document.documentElement);
  const value = (name: string) => style.getPropertyValue(name).trim();
  const weights = ['--weight-regular', '--weight-medium', '--weight-semibold', '--weight-bold'];

  return (
    <div className="foundation-typography">
      <style>{`
        .foundation-typography { background: var(--bg); color: var(--body-c); font-family: var(--font-sans); container-type: inline-size; min-width: 0; padding: var(--space-6); line-height: var(--leading-ui); }
        .foundation-typography h2 { margin: var(--space-6) 0 var(--space-4); color: var(--ink); font-size: var(--text-h2); font-weight: var(--weight-semibold); }
        .foundation-typography h2:first-of-type { margin-top: 0; }
        .foundation-typography .type-row { display: grid; grid-template-columns: 110px minmax(0, 1fr); gap: var(--space-5); align-items: baseline; padding-block: var(--space-6); border-bottom: 1px solid var(--line); }
        .foundation-typography .type-row:last-child { border-bottom: 0; }
        .foundation-typography .type-caption { display: grid; gap: var(--space-1); color: var(--muted); font: var(--weight-regular) var(--text-micro)/var(--leading-ui) var(--font-mono); }
        .foundation-typography .type-caption code { font: inherit; }
        .foundation-typography .type-row > div:last-child { overflow-wrap: anywhere; }
        @container (max-width: 600px) {
          .foundation-typography .type-row { grid-template-columns: 1fr; gap: var(--space-3); }
          .foundation-typography .type-caption { display: flex; justify-content: space-between; }
        }
        @media (max-width: 480px) { .foundation-typography { padding: var(--space-5); } }
      `}</style>
      <h2>書体</h2>
      {['--font-sans', '--font-mono'].map(name => (
        <div className="type-row" key={name}>
          <code className="type-caption">{name}</code>
          <div style={{ fontFamily: `var(${name})` }}>
            {value(name)}
            <div>Aa Bb Gg / 0123456789 / 設計を言葉にする</div>
          </div>
        </div>
      ))}
      <h2>文字の役割</h2>
      {Object.entries(samples).map(([role, sample]) => {
        const prefix = `--type-${role}`;
        return (
          <div className="type-row" key={role}>
            <div className="type-caption">
              <code>{role}</code>
              <span>{value(`${prefix}-font-size`)} / {value(`${prefix}-font-weight`)}</span>
            </div>
            <div style={{
              fontFamily: `var(${prefix}-font-family)`,
              fontSize: `var(${prefix}-font-size)`,
              fontWeight: `var(${prefix}-font-weight)`,
              lineHeight: `var(${prefix}-line-height)`,
              letterSpacing: `var(${prefix}-letter-spacing)`,
            }}>{sample}</div>
          </div>
        );
      })}
      <h2>ウェイト</h2>
      {weights.map(name => (
        <div className="type-row" key={name}>
          <div className="type-caption"><code>{name.slice('--weight-'.length)}</code><span>{value(name)}</span></div>
          <div style={{ fontWeight: `var(${name})` }}>仕組みをつくる、知識をつなぐ。<br />Consider every detail. 0123</div>
        </div>
      ))}
    </div>
  );
}
