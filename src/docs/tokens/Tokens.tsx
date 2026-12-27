/// <reference types="vite/client" />
import { useLayoutEffect, useRef, useState } from 'react';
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
  light: string;
  dark: string;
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
  const light = useRef<HTMLDivElement>(null);
  const dark = useRef<HTMLDivElement>(null);
  const [tokens, setTokens] = useState<Token[]>([]);

  useLayoutEffect(() => {
    if (!light.current || !dark.current) return;
    const lightStyle = getComputedStyle(light.current);
    const darkStyle = getComputedStyle(dark.current);

    setTokens(tokenNames().map(name => {
      const lightValue = lightStyle.getPropertyValue(name).trim();
      const darkValue = darkStyle.getPropertyValue(name).trim();
      const group = groups.find(group => group.matches.test(name))?.name
        ?? (CSS.supports('color', lightValue) ? 'Color' : 'Other');

      return { name, group, light: lightValue, dark: darkValue };
    }));
  }, []);

  return (
    <div className="token-catalog">
      <div ref={light} data-theme="light" data-omi-scope="" hidden />
      <div ref={dark} data-theme="dark" data-omi-scope="" hidden />
      <style>{`
        .token-catalog { background: var(--bg); color: var(--body-c); font-family: var(--font-sans); min-width: 0; padding: var(--space-4); }
        .token-catalog h2 { margin: 0 0 var(--space-3); color: var(--ink); font-size: var(--text-h3); border: 0; padding: 0; }
        .token-catalog section + section { margin-top: var(--space-6); }
        .token-catalog .token-table { overflow-x: auto; }
        .token-catalog table { display: table; border-collapse: collapse; width: 100%; min-width: 32rem; table-layout: fixed; font-size: var(--text-meta); }
        .token-catalog table thead th, .token-catalog table tbody th, .token-catalog table tbody td { padding: var(--space-2); border: 0; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; overflow-wrap: anywhere; color: var(--body-c); background: transparent; }
        .token-catalog tr { background: transparent !important; }
        .token-catalog th:first-child { width: 38%; }
        .token-catalog th { font-weight: var(--weight-medium); }
        .token-catalog code { font: var(--text-micro)/var(--leading-ui) var(--font-mono); color: var(--ink); background: transparent; border: 0; padding: 0; white-space: normal; }
        .token-catalog .token-swatch { display: inline-block; width: 1em; height: 1em; margin-inline-end: var(--space-1); vertical-align: middle; border: 1px solid var(--line); border-radius: var(--radius-sm); }
      `}</style>
      {categories.map(category => {
        const rows = tokens.filter(token => token.group === category);
        if (rows.length === 0) return null;

        return (
          <section key={category}>
            <h2>{category}</h2>
            <div className="token-table" role="region" aria-label={category + " tokens"} tabIndex={0}>
              <table aria-label={category}>
                <thead><tr><th scope="col">Token</th><th scope="col">Light</th><th scope="col">Dark</th></tr></thead>
                <tbody>
                  {rows.map(token => (
                    <tr key={token.name}>
                      <th scope="row"><code>{token.name}</code></th>
                      {(['light', 'dark'] as const).map(theme => (
                        <td key={theme}>
                          {category === 'Color' && (
                            <span className="token-swatch" style={{ background: token[theme] }} aria-hidden="true" />
                          )}
                          <code>{token[theme] || '—'}</code>
                        </td>
                      ))}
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
