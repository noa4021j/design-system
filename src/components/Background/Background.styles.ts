import { css } from 'lit';

export default css`
:host { position: fixed; inset: 0; z-index: var(--omi-background-z-index, 0); pointer-events: none; }
:host([mode="contained"]) { position: relative; min-block-size: 240px; }
.background { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.grid {
  position: absolute; inset: 0 0 auto; block-size: min(900px, 100%);
  background-image: linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px);
  background-size: var(--grid-size) var(--grid-size); mask-image: linear-gradient(to bottom, black 0%, transparent 72%);
}
.glow-a, .glow-b { position: absolute; background: radial-gradient(closest-side, var(--glow-a), transparent 72%); }
.glow-a { inset-block-start: -260px; inset-inline-start: 16%; inline-size: 920px; block-size: 560px; filter: blur(48px); }
.glow-b { inset-block-start: -120px; inset-inline-end: 2%; inline-size: 640px; block-size: 480px; background: radial-gradient(closest-side, var(--glow-b), transparent 72%); filter: blur(56px); }
.grain { position: absolute; inset: 0; opacity: var(--grain-op); background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E"); }
`;
