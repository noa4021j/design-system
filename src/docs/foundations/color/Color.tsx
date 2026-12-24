import { useLayoutEffect, useRef, useState } from 'react';

const colors = [
  '--bg', '--card', '--chip', '--ink', '--body-c', '--sub', '--muted', '--faint', '--ghost', '--dim',
  '--line', '--line-soft', '--accent', '--accent-wash', '--stripe-a', '--stripe-b',
  '--glow', '--glow-a', '--glow-b', '--grid', '--shadow', '--shadow-soft', '--nav-bg',
  '--status-note', '--status-tip', '--status-warn', '--status-danger',
  '--code-bg', '--code-header', '--code-text', '--code-comment', '--code-keyword',
  '--code-function', '--code-type', '--code-string', '--code-meta', '--code-dim',
  '--code-dot-red', '--code-dot-yellow', '--code-dot-green',
];

export function Color() {
  const container = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});

  useLayoutEffect(() => {
    const element = container.current;
    if (!element) return;

    const update = () => {
      const style = getComputedStyle(element);
      setValues(Object.fromEntries(colors.map(name => [name, style.getPropertyValue(name).trim()])));
    };

    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="foundation-color" ref={container}>
      <style>{`
        .foundation-color { background: var(--bg); color: var(--body-c); font-family: var(--font-sans); min-width: 0; padding: var(--space-6); line-height: var(--leading-ui); }
        .foundation-color h2 { margin: 0 0 var(--space-4); color: var(--ink); font-size: var(--text-h2); font-weight: var(--weight-semibold); }
        .foundation-color .swatch-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); gap: var(--space-6); }
        .foundation-color .color-swatch { display: grid; gap: var(--space-2); min-width: 0; }
        .foundation-color .color-swatch > span:first-child { height: 64px; border: 1px solid var(--line); border-radius: var(--radius-md); }
        .foundation-color .color-swatch code { font: var(--weight-regular) var(--text-micro)/1.6 var(--font-mono); color: var(--ink); }
        .foundation-color .color-swatch > span:last-child { font: var(--weight-regular) var(--text-micro)/var(--leading-ui) var(--font-mono); color: var(--sub); overflow-wrap: anywhere; }
        @media (max-width: 480px) { .foundation-color { padding: var(--space-5); } }
      `}</style>
      <h2>色見本</h2>
      <div className="swatch-grid">
        {colors.map(name => (
          <div className="color-swatch" key={name}>
            <span style={{ background: `var(${name})` }} aria-hidden="true" />
            <code>{name}</code>
            <span>{values[name]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
