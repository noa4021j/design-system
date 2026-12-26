import { css } from 'lit';

export default css`
div {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--omi-card-grid-min-width, 240px)), 1fr));
  gap: var(--omi-card-grid-gap, var(--space-4));
}
slot { display: contents; }
::slotted(*) { min-inline-size: 0; }
`;
