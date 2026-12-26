const relatedTokens = {
  '--page-gutter': 'ページ左右の余白',
  '--section-gap': 'セクション間の余白',
  '--prose-max': '長文の本文幅',
  '--content-max': '標準コンテンツ幅',
  '--wide-max': '一覧などに使う広い幅',
};

export function Spacing() {
  const style = getComputedStyle(document.documentElement);
  const value = (name: string) => style.getPropertyValue(name).trim();
  const spacing = ['--space-1', '--space-2', '--space-3', '--space-4', '--space-5', '--space-6',
    '--space-8', '--space-10', '--space-12', '--space-16', '--space-22'];

  return (
    <div className="foundation-spacing">
      <style>{`
        .foundation-spacing { background: var(--bg); color: var(--body-c); font-family: var(--font-sans); container-type: inline-size; min-width: 0; padding: var(--space-6); line-height: var(--leading-ui); }
        .foundation-spacing h2 { margin: var(--space-6) 0 var(--space-4); color: var(--ink); font-size: var(--text-h2); font-weight: var(--weight-semibold); }
        .foundation-spacing h2:first-of-type { margin-top: 0; }
        .foundation-spacing .spacing-row { display: grid; grid-template-columns: 100px 60px minmax(0, 1fr); align-items: center; gap: var(--space-4); border-bottom: 1px solid var(--line); padding-block: var(--space-3); font: var(--weight-regular) var(--text-micro)/var(--leading-ui) var(--font-mono); }
        .foundation-spacing .spacing-bar { background: var(--accent); height: 10px; border-radius: 2px; max-width: 100%; }
        .foundation-spacing .table-scroll { overflow-x: auto; }
        .foundation-spacing table { border-collapse: collapse; width: 100%; font-size: var(--text-meta); text-align: left; white-space: nowrap; }
        .foundation-spacing :where(th, td) { padding: var(--space-3) var(--space-4); border-bottom: 1px solid var(--line); }
        .foundation-spacing th { font-weight: var(--weight-medium); color: var(--ink); }
        .foundation-spacing td { color: var(--sub); font-family: var(--font-mono); }
        @container (max-width: 600px) {
          .foundation-spacing .spacing-row { grid-template-columns: 80px 40px minmax(0, 1fr); gap: var(--space-2); }
        }
        @media (max-width: 480px) { .foundation-spacing { padding: var(--space-5); } }
      `}</style>
      <h2>余白</h2>
      {spacing.map(name => (
        <div className="spacing-row" key={name}>
          <code>{name}</code><span>{value(name)}</span><span className="spacing-bar" style={{ width: `var(${name})` }} />
        </div>
      ))}
      <h2>用途別の余白とコンテンツ幅</h2>
      <div className="table-scroll">
        <table>
          <thead><tr><th scope="col">変数</th><th scope="col">値</th><th scope="col">用途</th></tr></thead>
          <tbody>
            {Object.entries(relatedTokens).map(([name, description]) => (
              <tr key={name}><th scope="row"><code>{name}</code></th><td>{value(name)}</td><td>{description}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
