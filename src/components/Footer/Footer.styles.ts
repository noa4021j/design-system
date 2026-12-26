import { css } from 'lit';

export default css`
footer { border-block-start: 1px solid var(--line); }
.inner { max-inline-size: var(--content-max); margin-inline: auto; padding: var(--space-6) var(--page-gutter); }
.build { margin-block-end: var(--space-3); font: var(--text-micro)/var(--leading-ui) var(--font-mono); color: var(--dim); }
.row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-3); color: var(--muted); font: var(--text-ui)/var(--leading-ui) var(--font-mono); }
nav { display: flex; flex-wrap: wrap; gap: var(--space-4); }
::slotted(a) { color: var(--muted); text-decoration: none; }
::slotted(a:hover) { color: var(--ink); }
::slotted(a:focus-visible) { outline: 2px solid var(--accent); outline-offset: 3px; }
@media (max-width: 639px) { .row { flex-direction: column; align-items: flex-start; } }
`;
