import { LitElement, html, svg, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Icon.styles.js';

export type IconName = 'github' | 'x' | 'linkedin' | 'rss' | 'speakerdeck' | 'star' | 'rocket' | 'open-book' | 'setting' | 'approve-check';
const paths = {
  github:
    "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  x: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z",
  rss: "M19.199 24C19.199 13.467 10.533 4.8 0 4.8V0c13.165 0 24 10.835 24 24h-4.801zM3.291 17.415c1.814 0 3.293 1.479 3.293 3.295 0 1.813-1.485 3.29-3.301 3.29C1.47 24 0 22.526 0 20.71s1.475-3.294 3.291-3.295zM15.909 24h-4.665c0-6.169-5.075-11.245-11.244-11.245V8.09c8.727 0 15.909 7.184 15.909 15.91z",
} as const;

const linePaths = {
  star: 'm12 3 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.4 6.3-.9L12 3Z',
  rocket: 'M12 15l-3-3c1-5 5-9 11-9 0 6-4 10-9 11l-3-3 M9 12l-4 1-2 4 6-1 M12 15l-1 6 4-2 1-4 M6 18l-3 3 M15 8h.01',
  'open-book': 'M12 6c-3-3-7-3-10-2v15c4-1 8 0 10 2 2-2 6-3 10-2V4c-3-1-7-1-10 2v15',
  setting: 'M10 3h4l.5 2.2 2 .9 2-.9 2 3.5-1.8 1.4v2.3l1.8 1.4-2 3.5-2-.9-2 .9-.5 2.2h-4l-.5-2.2-2-.9-2 .9-2-3.5 1.8-1.4v-2.3L3.5 8.7l2-3.5 2 .9 2-.9L10 3Z M15 11.3a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  'approve-check': 'M12 2.5 15 4l3.3.5 1.2 3.1 2 2.6-1 3.2-.1 3.3-2.8 1.8-2 2.7-3.3-.2-3.3.2-2-2.7-2.8-1.8-.1-3.3-1-3.2 2-2.6 1.2-3.1L9 4l3-1.5Z M8 12l3 3 5-6',
} as const;

/** 装飾用のブランド・汎用アイコン。操作のアクセシブルな名称は利用側で設定する。 */
export class OmiIcon extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ reflect: true, useDefault: true }) accessor name: IconName = 'github';

  protected render(): TemplateResult {
    if (this.name === 'speakerdeck') return html`
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="4" width="18" height="13" rx="2"></rect><path d="M8 21h8M12 17v4"></path>
      </svg>`;
    const linePath = Object.hasOwn(linePaths, this.name) ? linePaths[this.name as keyof typeof linePaths] : undefined;
    if (linePath) return html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d=${linePath}></path></svg>`;
    const path = Object.hasOwn(paths, this.name) ? paths[this.name as keyof typeof paths] : undefined;
    return html`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">${path ? svg`<path d=${path}></path>` : nothing}</svg>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-icon': OmiIcon; } }
