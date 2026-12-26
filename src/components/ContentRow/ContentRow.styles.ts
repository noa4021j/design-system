import { css } from 'lit';

export default css`
:host { color: var(--ink); }
article {
  display: flex; align-items: baseline; gap: var(--space-4);
  border-block-end: 1px solid var(--line-soft); padding: var(--space-5) var(--space-2);
  transition: background-color var(--dur-fast), transform var(--dur-base) var(--ease-out);
}
.copy { display: grid; gap: 6px; flex: 1; min-inline-size: 0; }
slot { display: contents; }
::slotted([slot="index"]) { flex: none; color: var(--dim); font: var(--text-meta)/var(--leading-ui) var(--font-mono); min-inline-size: var(--space-6); }
::slotted([slot="meta"]) { margin: 0; color: var(--faint); font: var(--text-micro)/var(--leading-ui) var(--font-mono); transition: color var(--dur-fast); }
::slotted([slot="heading"]) { margin: 0; color: var(--ink); font: var(--weight-semibold) var(--text-h3)/var(--leading-tight) var(--font-sans); overflow-wrap: anywhere; transition: color var(--dur-fast); }
::slotted([slot="description"]) { margin: 0; color: var(--muted); font: var(--text-ui)/var(--leading-ui) var(--font-sans); }
::slotted([slot="tags"]) { margin-block-start: var(--space-1); }
.arrow { flex: none; color: var(--accent); font: var(--text-ui)/var(--leading-ui) var(--font-mono); opacity: 0; transform: translateX(-6px); transition: opacity var(--dur-fast), transform var(--dur-fast); }
:host(:hover) article { background: var(--accent-wash); transform: translateX(6px); }
:host(:hover) ::slotted([slot="heading"]), :host(:hover) ::slotted([slot="meta"]) { color: var(--accent); }
:host(:hover) .arrow { opacity: 1; transform: translateX(0); }
:host([size="sm"]) article { padding: var(--space-1); border-block-end: 0; gap: var(--space-3); }
:host([size="sm"]) ::slotted([slot="heading"]) { font-size: var(--text-ui); }
@media (prefers-reduced-motion: reduce) {
  article, .arrow, ::slotted([slot="heading"]), ::slotted([slot="meta"]) { transition: none; }
  :host(:hover) article, .arrow { transform: none; }
}
`;
