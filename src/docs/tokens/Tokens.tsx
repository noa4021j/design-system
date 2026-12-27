/// <reference types="vite/client" />
import { useLayoutEffect, useState } from 'react';
import source from '../../tokens.css?raw';

const groups = [
  { name: 'Typography', matches: /^--(font-|text-|leading-|tracking-|weight-|type-)/ },
  { name: 'Spacing', matches: /^--space-/ },
  { name: 'Layout', matches: /^--(content-max|prose-max|wide-max|page-gutter|section-gap)$/ },
  { name: 'Radius', matches: /^--radius-/ },
  { name: 'Elevation', matches: /^--elev-/ },
  { name: 'Motion', matches: /^--(ease-|dur-)/ },
  { name: 'Effects', matches: /^--(grid-size|nav-blur|grain-op)$/ },
];
const categories = ['Color', ...groups.map(group => group.name), 'Other'];

type Token = {
  name: string;
  group: string;
  value: string;
};

function tokenNames(): string[] {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(source);

  return [...new Set(
    Array.from(sheet.cssRules).flatMap(rule =>
      rule instanceof CSSStyleRule
        ? Array.from(rule.style).filter(name => name.startsWith('--'))
        : [],
    ),
  )];
}

export function Tokens() {
  const [tokens, setTokens] = useState<Token[]>([]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const names = tokenNames();
    const update = () => {
      const style = getComputedStyle(root);
      setTokens(names.map(name => {
        const value = style.getPropertyValue(name).trim();
        const group = groups.find(group => group.matches.test(name))?.name
          ?? (CSS.supports('color', value) ? 'Color' : 'Other');

        return { name, group, value };
      }));
    };

    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="token-catalog">
      <style>{`
        .token-catalog { min-width: 0; }
        .token-catalog section + section { margin-top: var(--space-6); }
        .token-catalog .token-table { overflow-x: auto; }
        .token-catalog table { display: table; border-collapse: collapse; width: 100%; min-width: 24rem; table-layout: fixed; font-size: var(--text-meta); }
        .token-catalog table thead th, .token-catalog table tbody th, .token-catalog table tbody td { padding: var(--space-2); border: 0; border-bottom: 1px solid color-mix(in srgb, currentColor 18%, transparent); text-align: left; vertical-align: top; overflow-wrap: anywhere; background: transparent; }
        .token-catalog tr { background: transparent !important; }
        .token-catalog th:first-child { width: 38%; }
        .token-catalog th { font-weight: var(--weight-medium); }
        .token-catalog code { font: var(--text-micro)/var(--leading-ui) var(--font-mono); background: transparent; border: 0; padding: 0; white-space: normal; }
        .token-catalog .token-swatch { display: inline-block; width: 1em; height: 1em; margin-inline-end: var(--space-1); vertical-align: middle; border: 1px solid color-mix(in srgb, currentColor 18%, transparent); border-radius: var(--radius-sm); }
      `}</style>
      {categories.map(category => {
        const rows = tokens.filter(token => token.group === category);
        if (rows.length === 0) return null;

        return (
          <section key={category}>
            <h2>{category}</h2>
            <div className="token-table" role="region" aria-label={category + " tokens"} tabIndex={0}>
              <table aria-label={category}>
                <thead><tr><th scope="col">Token</th><th scope="col">Value</th></tr></thead>
                <tbody>
                  {rows.map(token => (
                    <tr key={token.name}>
                      <th scope="row"><code>{token.name}</code></th>
                      <td>
                        {category === 'Color' && (
                          <span className="token-swatch" style={{ background: token.value }} aria-hidden="true" />
                        )}
                        <code>{token.value || '—'}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
    </div>
  );
}
