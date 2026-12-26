import { css } from 'lit';

export default css`
nav { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-3); font: var(--text-micro)/var(--leading-ui) var(--font-mono); }
::slotted(a) { color: var(--ghost); text-decoration: none; border-inline-start: 2px solid transparent; padding-inline-start: var(--space-2); transition: color var(--dur-fast), border-color var(--dur-fast); }
::slotted(a[aria-current="location"]) { color: var(--accent); font-weight: var(--weight-semibold); border-inline-start-color: var(--accent); }
::slotted(a:hover) { color: var(--ink); }
::slotted(a:focus-visible) { outline: 2px solid var(--accent); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { ::slotted(a) { transition: none; } }
`;
