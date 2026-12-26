import { css } from 'lit';

export default css`
/* card: Shadow DOM styles. */
:host {
  --omi-card-bg: var(--chip);
  --omi-card-border: 1px solid var(--line-soft);
  --omi-card-radius: var(--radius-lg);
  --omi-card-pad: 16px 18px;
  --omi-card-title-size: var(--text-ui);
}

/* ---------- Card ---------- */

.omi-card {
  position: relative;
  border: var(--omi-card-border);
  border-radius: var(--omi-card-radius);
  background: var(--omi-card-bg);
  padding: var(--omi-card-pad);
}

.omi-card__title {
  margin: 0;
  font-family: var(--type-heading-font-family);
  font-size: var(--omi-card-title-size);
  font-weight: var(--weight-semibold);
  line-height: 1.6;
  color: var(--ink);
}

.omi-card__body { margin-block-start: var(--space-3); }
.omi-card__title[hidden] + .omi-card__body { margin-block-start: 0; }
.omi-card__footer { margin-block-start: var(--space-4); }
::slotted([slot="heading"]) { margin: 0; font: inherit; color: inherit; }
::slotted(p:first-child) { margin-block-start: 0; }
::slotted(p:last-child) { margin-block-end: 0; }

:host([variant="link"]) .omi-card {
  transition: border-color var(--dur-fast), background-color var(--dur-fast);
}
:host([variant="link"]) .omi-card__body { color: var(--muted); }
:host([variant="link"]:hover) .omi-card {
  border-color: var(--accent);
  background: var(--accent-wash);
}
@media (prefers-reduced-motion: reduce) { :host([variant="link"]) .omi-card { transition: none; } }

:host([variant="plain"]) .omi-card, :host([variant="ruled"]) .omi-card {
  padding: 0;
  background: transparent;
  border: 0;
  border-radius: 0;
}
:host([variant="ruled"]) .omi-card { border-block-start: 2px solid var(--ink); padding-block-start: var(--space-4); }
:host([variant="plain"]) .omi-card__body, :host([variant="ruled"]) .omi-card__body { color: var(--muted); font-size: var(--text-meta); line-height: var(--leading-prose); }
slot[name="marker"], slot[name="eyebrow"] { display: contents; }
::slotted([slot="eyebrow"]) { display: block; margin: 0 0 var(--space-2); color: var(--accent); font: var(--weight-semibold) var(--text-meta)/var(--leading-ui) var(--font-mono); }
::slotted([slot="marker"]) { position: absolute; inset-block-start: var(--space-2); inset-inline-end: 0; font: var(--weight-bold) 40px/1 var(--font-mono); color: var(--line-soft); pointer-events: none; }
`;
