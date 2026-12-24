import { css } from 'lit';

export default css`
:host { color: var(--ink); }
:host(:hover) {
  --omi-cover-shadow: var(--elev-hover);
  --omi-cover-transform: translateY(-4px);
  --omi-cover-image-transform: scale(1.045);
}
.info { display: flex; justify-content: space-between; align-items: baseline; gap: var(--space-6); margin-block-start: var(--space-4); }
.copy { display: grid; gap: 6px; min-inline-size: 0; }
.meta { display: grid; gap: var(--space-1); font: var(--text-meta)/var(--leading-ui) var(--font-mono); color: var(--faint); text-align: end; flex: none; }
::slotted([slot="heading"]) { margin: 0; font: var(--weight-bold) 20px/var(--leading-tight) var(--font-sans); color: var(--ink); transition: color var(--dur-fast); overflow-wrap: anywhere; }
::slotted([slot="description"]) { margin: 0; color: var(--muted); font: var(--text-ui)/var(--leading-ui) var(--font-sans); }
::slotted([slot="action"]) { color: var(--accent); }
:host(:hover) ::slotted([slot="heading"]) { color: var(--accent); }
:host([variant="featured"]) .info, :host([variant="compact"]) .info { flex-direction: column-reverse; align-items: stretch; gap: var(--space-1); }
:host([variant="featured"]) .meta, :host([variant="compact"]) .meta { text-align: start; }
:host([variant="compact"]) .info { margin-block-start: var(--space-3); }
:host([variant="compact"]) ::slotted([slot="heading"]) { font-size: var(--text-body); }
@media (max-width: 639px) { .info { flex-direction: column; gap: var(--space-2); } .meta { text-align: start; } }
@media (prefers-reduced-motion: reduce) {
  :host(:hover) { --omi-cover-transform: none; --omi-cover-image-transform: none; }
  ::slotted([slot="heading"]) { transition: none; }
}
`;
