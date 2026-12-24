import { css } from 'lit';

export default css`
:host { --_height: 220px; --_radius: var(--radius-xl); }
:host([size="sm"]) { --_height: 170px; --_radius: var(--radius-lg); }
:host([size="lg"]) { --_height: 300px; }
:host([size="detail"]) { --_height: 280px; }
.cover {
  position: relative; overflow: hidden; block-size: var(--omi-media-cover-height, var(--_height));
  border: 1px solid var(--line); border-radius: var(--_radius); box-shadow: var(--omi-cover-shadow, var(--elev-float));
  transform: var(--omi-cover-transform, none); transition: box-shadow var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out);
}
.image {
  position: absolute; inset: 0; display: grid; place-items: center;
  background: repeating-linear-gradient(45deg, var(--stripe-a) 0 12px, var(--stripe-b) 12px 24px);
  color: var(--ghost); font: var(--text-meta) / var(--leading-ui) var(--font-mono);
  transform: var(--omi-cover-image-transform, none); transition: transform var(--dur-slow) var(--ease-out);
}
::slotted(img) { display: block; position: absolute; inset: 0; inline-size: 100%; block-size: 100%; object-fit: cover; }
::slotted([slot="index"]) {
  position: absolute; inset-block-start: var(--space-3); inset-inline-start: var(--space-4);
  color: var(--line); font: var(--weight-bold) 48px/1 var(--font-mono);
}
::slotted([slot="label"]) {
  position: absolute; inset-block-end: var(--space-3); inset-inline-start: var(--space-4);
  max-inline-size: calc(100% - var(--space-8)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  background: var(--nav-bg); backdrop-filter: blur(var(--nav-blur)); border: 1px solid var(--line-soft);
  border-radius: var(--radius-pill); padding: var(--space-1) var(--space-3);
  color: var(--sub); font: var(--text-micro)/var(--leading-ui) var(--font-mono);
}
@media (min-width: 640px) {
  :host([size="lg"]) { --_height: 380px; }
  :host([size="detail"]) { --_height: 360px; }
  ::slotted([slot="index"]) { font-size: 60px; }
}
@media (prefers-reduced-motion: reduce) { .cover, .image { transition: none; transform: none; } }
`;
