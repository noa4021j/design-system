import { css } from 'lit';

export default css`
article { position: relative; padding-block: var(--space-3); }
article::before { content: ''; position: absolute; inset-inline-start: calc(-1 * var(--space-6) - 5px); inset-block-start: calc(var(--space-3) + 6px); inline-size: 9px; block-size: 9px; border: 2px solid var(--bg); border-radius: 50%; background: var(--accent); }
.head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: var(--space-3); }
.title { display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--space-2); }
::slotted([slot="heading"]) { color: var(--accent); font: var(--weight-medium) var(--text-meta)/var(--leading-ui) var(--font-mono); margin: 0; }
::slotted([slot="meta"]) { color: var(--ghost); font: var(--text-meta)/var(--leading-ui) var(--font-mono); margin: 0; }
.body { color: var(--sub); font: var(--text-ui)/var(--leading-prose) var(--font-sans); margin-block-start: var(--space-2); }
::slotted(:not([slot])) { margin: 0; }
`;
