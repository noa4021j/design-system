import { css } from 'lit';

export default css`
/* badge: Shadow DOM styles. */
:host {
  --omi-badge-size: var(--type-label-font-size);
  --omi-badge-color: var(--accent);
  --omi-badge-border: 1px solid var(--line-soft);
  --omi-badge-radius: var(--radius-sm);
  --omi-badge-pad: 2px 8px;
}

.omi-badge {
  display: inline-block;
  font-family: var(--type-label-font-family);
  font-size: var(--omi-badge-size);
  color: var(--omi-badge-color);
  background: transparent;
  border: var(--omi-badge-border);
  border-radius: var(--omi-badge-radius);
  padding: var(--omi-badge-pad);
}

:host { display: inline-block; vertical-align: baseline; }
`;
