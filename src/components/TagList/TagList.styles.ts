import { css } from 'lit';

export default css`
:host { --_gap: var(--space-2); }
:host([size="sm"]) { --_gap: 6px; }
:host([size="lg"]) { --_gap: var(--space-3); }
::slotted(ul), ::slotted(ol) { display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--_gap); padding: 0; margin: 0; list-style: none; }
`;
