import { css } from 'lit';

export default css`
div[part="base"] { display: grid; grid-template-columns: var(--omi-detail-label-width, 132px) minmax(0,1fr) auto; align-items: baseline; gap: var(--space-4); border-block-end: 1px solid var(--line-soft); padding-block: 14px; }
.content { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px; min-inline-size: 0; }
slot { display: contents; }
::slotted([slot="label"]) { margin: 0; color: var(--accent); font: var(--weight-semibold) var(--text-meta)/var(--leading-ui) var(--font-mono); overflow-wrap: anywhere; }
::slotted([slot="meta"]) { margin: 0; color: var(--faint); font: var(--text-meta)/var(--leading-ui) var(--font-mono); }
:host([variant="inline"]) div[part="base"] { grid-template-columns: auto minmax(0,1fr) auto; }
:host([variant="inline"]) ::slotted([slot="label"]) { color: var(--sub); font: var(--weight-semibold) var(--text-ui)/var(--leading-ui) var(--font-sans); }
@media (max-width: 639px) { div[part="base"], :host([variant="inline"]) div[part="base"] { grid-template-columns: 1fr; gap: var(--space-2); } }
`;
