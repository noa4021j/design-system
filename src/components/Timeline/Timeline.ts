import { LitElement, html } from 'lit';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Timeline.styles.js';

/** ネイティブのリストを受け取るタイムライン。個々の内容はTimelineItemで表示する。 */
export class OmiTimeline extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  protected render(): TemplateResult {
    return html`<div part="base"><slot></slot></div>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-timeline': OmiTimeline; } }
