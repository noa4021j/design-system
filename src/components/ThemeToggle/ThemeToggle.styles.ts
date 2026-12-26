import { css } from 'lit';

export default css`
:host { display: inline-flex; }
button {
  display: inline-grid; place-items: center; inline-size: 32px; block-size: 32px; padding: 0;
  border: 1px solid var(--line); border-radius: var(--radius-pill); background: var(--chip);
  color: var(--muted); font: inherit; cursor: pointer;
  transition: border-color var(--dur-fast), color var(--dur-fast), transform var(--dur-fast);
}
button:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }
button:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { button { transition: none; } button:hover { transform: none; } }
`;
