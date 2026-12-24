import { css } from 'lit';

export default css`
/* Shared native element shell. Component-specific rules are colocated. */
:host {
  display: block;
  box-sizing: border-box;
  min-width: 0;
  color: var(--body-c);
  font-family: var(--font-sans);
  line-height: var(--leading-ui);
}
:host([hidden]), [hidden] { display: none !important; }
*, *::before, *::after { box-sizing: border-box; }
`;
