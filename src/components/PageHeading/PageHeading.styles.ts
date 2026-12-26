import { css } from 'lit';

export default css`
header { display: flex; align-items: baseline; justify-content: space-between; gap: var(--space-4); }
.content { display: grid; gap: var(--space-3); min-inline-size: 0; }
slot { display: contents; }
::slotted([slot="eyebrow"]) { margin: 0; font: var(--weight-semibold) var(--text-meta)/var(--leading-ui) var(--font-mono); color: var(--muted); letter-spacing: var(--tracking-eyebrow); text-transform: uppercase; }
::slotted([slot="heading"]) { margin: 0; font: var(--weight-bold) var(--text-title)/var(--leading-tight) var(--font-sans); color: var(--ink); letter-spacing: var(--tracking-heading); overflow-wrap: anywhere; }
::slotted([slot="meta"]) { margin: 0; font: var(--text-meta)/var(--leading-ui) var(--font-mono); color: var(--faint); }
::slotted([slot="actions"]) { font: var(--text-meta)/var(--leading-ui) var(--font-mono); color: var(--muted); }
:host([variant="article"]) header { padding-block-end: var(--space-8); border-block-end: 1px solid var(--line); }
:host([variant="article"]) ::slotted([slot="eyebrow"]) { text-transform: none; letter-spacing: var(--tracking-normal); font-weight: var(--weight-regular); color: var(--ghost); }
@media (max-width: 639px) { header { flex-wrap: wrap; } }
`;
