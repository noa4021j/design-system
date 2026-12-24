import { css } from 'lit';

export default css`
section {
  position: relative; overflow: hidden; border: 1px solid var(--line-soft); border-radius: var(--radius-xl);
  padding: var(--space-10); background: var(--accent-wash); text-align: center;
}
section::before { content: ''; position: absolute; pointer-events: none; inline-size: 520px; block-size: 260px; inset-block-start: -130px; inset-inline-start: 50%; translate: -50% 0; background: radial-gradient(closest-side, var(--glow-a), transparent 72%); filter: blur(48px); }
.content { position: relative; display: grid; justify-items: center; gap: var(--space-3); }
::slotted([slot="eyebrow"]) { margin: 0; color: var(--muted); font: var(--weight-semibold) var(--text-micro)/var(--leading-ui) var(--font-mono); letter-spacing: var(--tracking-eyebrow); text-transform: uppercase; }
::slotted([slot="heading"]) { margin: 0; color: var(--ink); font: var(--weight-bold) var(--text-h1)/var(--leading-tight) var(--font-sans); letter-spacing: var(--tracking-heading); }
::slotted(:not([slot])) { margin: 0; color: var(--sub); font-size: var(--text-ui); line-height: var(--leading-prose); }
.actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: var(--space-2); }
.actions:not(:empty) { margin-block-start: var(--space-2); }
@media (max-width: 639px) { section { padding: var(--space-6); } }
`;
