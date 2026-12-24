import { css } from 'lit';

export default css`
:host { display: inline-flex; vertical-align: middle; }
::slotted(a), ::slotted(button) {
  display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2);
  box-sizing: border-box; min-block-size: 40px; padding: 8px var(--space-4);
  border: 1px solid var(--accent); border-radius: var(--radius-md);
  color: var(--bg); background: var(--accent); text-decoration: none; cursor: pointer;
  font: var(--weight-semibold) var(--text-ui)/var(--leading-ui) var(--font-sans);
  transition: color var(--dur-fast), background-color var(--dur-fast), border-color var(--dur-fast);
}
::slotted(a:hover), ::slotted(button:not(:disabled):hover) { background: var(--ink); border-color: var(--ink); color: var(--bg); }
:host([variant="secondary"]) ::slotted(a), :host([variant="secondary"]) ::slotted(button) { background: var(--chip); border-color: var(--line); color: var(--sub); }
:host([variant="secondary"]) ::slotted(a:hover), :host([variant="secondary"]) ::slotted(button:not(:disabled):hover), :host([variant="secondary"]) ::slotted(a[aria-current="page"]) { background: var(--accent-wash); border-color: var(--accent); color: var(--accent); }
::slotted(a:focus-visible), ::slotted(button:focus-visible) { outline: 2px solid var(--accent); outline-offset: 3px; }
::slotted(button:disabled) { opacity: 0.5; cursor: default; }
@media (prefers-reduced-motion: reduce) { ::slotted(a), ::slotted(button) { transition: none; } }
`;
