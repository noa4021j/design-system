import { css } from 'lit';

export default css`
:host {
  display: inline-flex;
  --_size: 38px;
  vertical-align: middle;
}
:host([size="sm"]) { --_size: 32px; }
:host([size="lg"]) { --_size: 40px; }
::slotted(a), ::slotted(button) {
  display: inline-flex; align-items: center; justify-content: center;
  box-sizing: border-box; inline-size: var(--omi-icon-button-size, var(--_size));
  block-size: var(--omi-icon-button-size, var(--_size));
  padding: 0; border: 1px solid var(--line); border-radius: var(--radius-pill);
  background: var(--chip); color: var(--sub); text-decoration: none; cursor: pointer;
  font: inherit;
  transition: border-color var(--dur-fast), color var(--dur-fast), transform var(--dur-fast);
}
::slotted(a:hover), ::slotted(button:not(:disabled):hover) { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }
::slotted(a:focus-visible), ::slotted(button:focus-visible) { outline: 2px solid var(--accent); outline-offset: 3px; }
::slotted(button:disabled) { color: var(--dim); cursor: default; }
@media (prefers-reduced-motion: reduce) {
  ::slotted(a), ::slotted(button) { transition: none; }
  ::slotted(a:hover), ::slotted(button:hover) { transform: none; }
}
`;
