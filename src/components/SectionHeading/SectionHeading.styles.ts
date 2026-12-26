import { css } from 'lit';

export default css`
div { display: flex; align-items: center; gap: var(--space-2); font: var(--weight-semibold) var(--text-meta)/var(--leading-ui) var(--font-mono); letter-spacing: var(--tracking-eyebrow); text-transform: uppercase; color: var(--muted); }
slot { display: contents; }
.number { flex: none; color: var(--accent); }
.rule { flex: 1; min-inline-size: var(--space-2); block-size: 1px; background: var(--line); margin-inline: var(--space-2); }
.mark { flex: none; font: var(--weight-bold) 26px/1 var(--font-mono); color: var(--line); }
::slotted(:not([slot])) { color: inherit; font: inherit; letter-spacing: inherit; text-transform: inherit; margin: 0; }
::slotted([slot="actions"]) { color: var(--muted); font: var(--weight-regular) var(--text-meta)/var(--leading-ui) var(--font-mono); letter-spacing: normal; text-transform: none; flex: none; }
:host([variant="simple"]) .rule { visibility: hidden; }
`;
