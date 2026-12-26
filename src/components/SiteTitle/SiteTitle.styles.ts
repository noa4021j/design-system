import { css } from 'lit';

export default css`
:host { display: inline-flex; min-inline-size: 0; max-inline-size: 100%; vertical-align: middle; }
.title { display: inline-flex; min-inline-size: 0; max-inline-size: 100%; align-items: baseline; gap: 0.4em; font: var(--weight-semibold) var(--text-ui)/var(--leading-ui) var(--font-mono); white-space: nowrap; color: var(--ink); }
.name { min-inline-size: 0; overflow: hidden; text-overflow: ellipsis; color: var(--accent); }
::slotted([slot="prefix"]) { color: var(--ink); font: inherit; flex: none; }
.cursor { color: var(--accent); font-weight: var(--weight-regular); margin-inline-start: -0.4em; animation: blink 1.1s step-start infinite; }
@keyframes blink { 50% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .cursor { animation: none; } }
`;
