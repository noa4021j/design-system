import { css } from 'lit';

export default css`
[part="tablist"] { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); border-block-end: 1px solid var(--line); }
::slotted(button[slot="tab"]) {
  border: 0; border-block-end: 2px solid transparent; background: transparent; color: var(--muted);
  margin-block-end: -1px; padding: var(--space-3) var(--space-4); cursor: pointer;
  font: var(--weight-medium) var(--text-meta)/var(--leading-ui) var(--font-mono);
}
::slotted(button[aria-selected="true"]) { border-block-end-color: var(--accent); color: var(--accent); font-weight: var(--weight-semibold); }
::slotted(button:not(:disabled):hover) { color: var(--accent); background: var(--accent-wash); }
::slotted(button:disabled) { color: var(--dim); cursor: default; }
::slotted(button:focus-visible), ::slotted([slot="panel"]:focus-visible) { outline: 2px solid var(--accent); outline-offset: 2px; }
[part="panels"] { padding-block-start: var(--space-4); }
::slotted([slot="panel"]) { min-inline-size: 0; }
::slotted([slot="panel"][hidden]) { display: none !important; }
`;
