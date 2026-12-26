import { css } from 'lit';

export default css`
:host { display: inline-block; max-inline-size: 100%; }
nav {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 2px;
  padding: 6px var(--space-2); border: 1px solid var(--line); border-radius: var(--radius-pill);
  background: var(--nav-bg); backdrop-filter: blur(var(--nav-blur)); box-shadow: var(--elev-raised);
  font: var(--text-meta)/var(--leading-ui) var(--font-mono);
}
::slotted(a) {
  padding: 6px var(--space-3); border-radius: var(--radius-pill); color: var(--muted);
  text-decoration: none; white-space: nowrap; transition: color var(--dur-fast), background-color var(--dur-fast);
}
::slotted(a[aria-current="page"]), ::slotted(a[aria-current="location"]) {
  background: var(--accent-wash); color: var(--ink); font-weight: var(--weight-semibold);
}
::slotted(a:hover) { background: var(--accent-wash); color: var(--ink); }
::slotted(a:focus-visible) { outline: 2px solid var(--accent); outline-offset: 2px; }
@media (max-width: 480px) { ::slotted(a) { padding-inline: var(--space-2); } }
@media (prefers-reduced-motion: reduce) { ::slotted(a) { transition: none; } }
`;
