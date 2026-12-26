import { css } from 'lit';

export default css`
:host { position: sticky; inset-block-start: var(--omi-header-top, var(--space-3)); z-index: var(--omi-header-z-index, 20); padding-inline: var(--space-4); }
header {
  display: grid; grid-template-columns: minmax(0,1fr) auto minmax(0,1fr); align-items: center;
  gap: var(--space-2); max-inline-size: var(--content-max); margin-inline: auto;
}
.meta, .actions { display: flex; align-items: center; gap: var(--space-3); min-inline-size: 0; font: var(--text-meta)/var(--leading-ui) var(--font-mono); color: var(--faint); }
.actions { justify-content: flex-end; }
.navigation { grid-column: 2; min-inline-size: 0; }
@media (max-width: 639px) {
  :host { padding-inline: 0; }
  header { grid-template-columns: minmax(0,1fr) auto; }
  .meta, ::slotted(omi-clock) { display: none; }
  .navigation { grid-column: 1; justify-self: center; }
}
`;
