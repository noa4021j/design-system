import { css } from 'lit';

export default css`
section { display: grid; gap: var(--space-5); justify-items: center; align-content: center; text-align: center; padding-block: var(--space-16); }
.portrait, .copy { display: grid; justify-items: center; gap: var(--space-3); min-inline-size: 0; }
slot { display: contents; }
::slotted([slot="heading"]) { margin: 0; color: var(--ink); font: var(--weight-bold) var(--text-display)/var(--leading-tight) var(--font-mono); letter-spacing: var(--tracking-display); overflow-wrap: anywhere; }
:host(:not([layout="split"])) ::slotted([slot="heading"]) { background: linear-gradient(105deg, var(--ink) 35%, var(--accent) 78%, var(--sub)); background-clip: text; color: transparent; }
::slotted([slot="eyebrow"]), ::slotted([slot="subtitle"]), ::slotted([slot="details"]), ::slotted([slot="footer"]) { margin: 0; font: var(--text-meta)/var(--leading-ui) var(--font-mono); color: var(--muted); }
::slotted([slot="description"]) { margin: var(--space-1) 0 0; max-inline-size: var(--prose-max); color: var(--sub); font: var(--text-ui)/var(--leading-prose) var(--font-sans); }
::slotted([slot="actions"]) { margin-block-start: var(--space-2); }
::slotted([slot="footer"]) { margin-block-start: var(--space-8); color: var(--dim); }
:host([layout="split"]) section { grid-template-columns: minmax(0,1fr) auto; text-align: start; align-content: start; gap: var(--space-10); padding-block: var(--space-8); }
:host([layout="split"]) .portrait { grid-column: 2; grid-row: 1; }
:host([layout="split"]) .copy { grid-column: 1; grid-row: 1; justify-items: start; }
@media (max-width: 639px) {
  :host([layout="split"]) section { grid-template-columns: 1fr; text-align: center; gap: var(--space-5); }
  :host([layout="split"]) .portrait { grid-column: 1; grid-row: 1; }
  :host([layout="split"]) .copy { grid-column: 1; grid-row: 2; justify-items: center; }
}
@media (forced-colors: active) { :host(:not([layout="split"])) ::slotted([slot="heading"]) { background: none; color: CanvasText; } }
`;
