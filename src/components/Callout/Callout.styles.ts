import { css } from 'lit';

export default css`
/* callout: Shadow DOM styles. */
:host {
  --omi-callout-color: var(--status-note);
  --omi-callout-bg: color-mix(in srgb, var(--omi-callout-color) 6%, transparent);
  --omi-callout-border: 1px solid color-mix(in srgb, var(--omi-callout-color) 28%, transparent);
  --omi-callout-radius: var(--radius-md);
  --omi-callout-pad: 14px 16px;
  --omi-callout-gap: 14px;
  --omi-callout-label-size: var(--text-meta);
  --omi-callout-text-size: var(--type-ui-font-size);
}

/* ---------- Callout ---------- */

.omi-callout {
  display: flex;
  gap: var(--omi-callout-gap);
  padding: var(--omi-callout-pad);
  border: var(--omi-callout-border);
  border-radius: var(--omi-callout-radius);
  background: var(--omi-callout-bg);
  color: var(--body-c);
}

.omi-callout--tip {
  --omi-callout-color: var(--status-tip);
}

.omi-callout--warn {
  --omi-callout-color: var(--status-warn);
}

.omi-callout--danger {
  --omi-callout-color: var(--status-danger);
}

.omi-callout--tip,
.omi-callout--warn,
.omi-callout--danger {
  --omi-callout-bg: color-mix(in srgb, var(--omi-callout-color) 6%, transparent);
  --omi-callout-border: 1px solid color-mix(in srgb, var(--omi-callout-color) 28%, transparent);
}

.omi-callout__label {
  flex-shrink: 0;
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--omi-callout-label-size);
  font-weight: 600;
  line-height: 1.7;
  color: var(--omi-callout-color);
  text-transform: uppercase;
  letter-spacing: var(--tracking-eyebrow);
}

.omi-callout__body {
  margin: 0;
  font-size: var(--omi-callout-text-size);
  line-height: 1.7;
  font-family: var(--font-sans);
}

.omi-callout__body { min-width: 0; }
::slotted([slot="label"]) { margin: 0; font: inherit; color: inherit; }
`;
