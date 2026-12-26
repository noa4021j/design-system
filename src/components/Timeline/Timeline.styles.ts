import { css } from 'lit';

export default css`
div { margin-inline-start: var(--space-1); border-inline-start: 1px solid var(--line); padding-inline-start: var(--space-6); padding-block: var(--space-1); }
::slotted(ol), ::slotted(ul) { list-style: none; padding: 0; margin: 0; }
`;
