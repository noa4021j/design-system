import { css } from 'lit';

export default css`
:host { display: inline-block; --_size: 110px; vertical-align: middle; }
:host([size="sm"]) { --_size: 26px; }
:host([size="lg"]) { --_size: 150px; }
span { display: block; inline-size: var(--omi-avatar-size, var(--_size)); aspect-ratio: 1; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius-pill); background: var(--chip); box-shadow: var(--elev-hover); }
::slotted(img) { display: block; inline-size: 100%; block-size: 100%; object-fit: cover; }
:host([size="sm"]) span { box-shadow: none; }
@media (max-width: 639px) { :host([size="lg"]) { --_size: 112px; } }
`;
