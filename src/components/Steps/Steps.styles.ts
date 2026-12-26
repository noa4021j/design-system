import { css } from 'lit';

export default css`
::slotted(ol) {
  display: grid; gap: var(--space-5);
  list-style: decimal outside; margin: 0;
  border-inline-start: 1px solid var(--line);
  padding-inline-start: var(--space-8);
  padding-block: var(--space-2);
  color: var(--body-c); line-height: var(--leading-prose);
}
`;
