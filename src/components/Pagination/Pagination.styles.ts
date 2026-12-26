import { css } from 'lit';

export default css`
nav { display: flex; justify-content: space-between; align-items: baseline; gap: var(--space-4); font: var(--text-ui)/var(--leading-ui) var(--font-mono); }
nav > div { min-inline-size: 0; }
nav > div:last-child { text-align: end; }
::slotted(a) { color: var(--accent); text-decoration: none; overflow-wrap: anywhere; }
::slotted(a:hover) { text-decoration: underline; }
::slotted(a:focus-visible) { outline: 2px solid var(--accent); outline-offset: 3px; }
::slotted(span) { color: var(--dim); }
`;
