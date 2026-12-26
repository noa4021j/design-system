import { css } from 'lit';

export default css`
/* code-block: Shadow DOM styles. */
:host {
  --omi-code-radius: var(--radius-md);
  --omi-code-border: 1px solid var(--line);
  --omi-code-shadow: 0 8px 24px var(--shadow-soft);
  --omi-code-header-bg: var(--code-header);
  --omi-code-header-pad: 9px 14px;
}

/* ---------- CodeBlock ----------
   角丸は外枠だけが持ち、内側は overflow で切り抜く。
   内側の要素が個別に角丸を持つと途中に段差が出る。 */

.omi-codeblock {
  border: var(--omi-code-border);
  border-radius: var(--omi-code-radius);
  box-shadow: var(--omi-code-shadow);
  overflow: hidden;
}

.omi-codeblock > * {
  border-radius: 0;
}

.omi-codeblock__header {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: var(--omi-code-header-pad);
  background: var(--omi-code-header-bg);
  font-family: var(--font-mono);
  font-size: var(--text-meta);
  color: var(--code-meta);
}

.omi-codeblock pre, ::slotted(pre[slot="source"]) {
  margin: 0;
  padding: 16px 18px;
  background: var(--code-bg);
  color: var(--code-text);
  font-family: var(--font-mono);
  font-size: var(--type-code-font-size);
  line-height: var(--type-code-line-height);
  overflow-x: auto;
}

pre:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
::slotted(pre[slot="source"]:focus-visible) { outline: 2px solid var(--accent); outline-offset: -2px; }
`;
