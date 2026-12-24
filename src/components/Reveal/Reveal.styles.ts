import { css } from 'lit';

export default css`
:host { opacity: 1; transform: none; transition: opacity var(--dur-reveal) var(--ease-out), transform var(--dur-reveal) var(--ease-out); }
:host([data-pending]:not(:focus-within)) { opacity: 0; transform: translateY(12px); }
@media (prefers-reduced-motion: reduce) { :host { opacity: 1 !important; transform: none !important; transition: none; } }
`;
