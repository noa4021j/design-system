import { css } from 'lit';

export default css`
/* chip: Shadow DOM styles. */
:host {
  --omi-chip-size: var(--type-label-font-size);
  --omi-chip-color: var(--muted);
  --omi-chip-border: 1px solid var(--line);
  --omi-chip-radius: var(--radius-sm);
  --omi-chip-pad: 4px 10px;
}

.omi-chip {
  display: inline-block;
  font-family: var(--type-label-font-family);
  font-size: var(--omi-chip-size);
  color: var(--omi-chip-color);
  border: var(--omi-chip-border);
  border-radius: var(--omi-chip-radius);
  padding: var(--omi-chip-pad);
  text-decoration: none;
  transition:
    border-color var(--dur-fast) var(--ease-out),
    color var(--dur-fast) var(--ease-out);
}

.omi-chip:hover {
  border-color: var(--accent);
  color: var(--accent);
}

:host { display: inline-block; vertical-align: baseline; }
.omi-chip:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.omi-chip[aria-disabled="true"] { color: var(--dim); border-color: var(--line); cursor: default; }

:host([variant="subtle"]) .omi-chip {
  background: var(--chip);
  border-color: var(--line-soft);
  font-size: var(--text-micro);
}
:host([variant="pill"]) .omi-chip {
  border-radius: var(--radius-pill);
  padding: var(--space-2) var(--space-4);
  font-size: var(--text-ui);
}
:host([variant="subtle"]) .omi-chip:not([aria-disabled="true"]):hover { border-color: var(--accent); }
@media (prefers-reduced-motion: reduce) { .omi-chip { transition: none; } }
`;
