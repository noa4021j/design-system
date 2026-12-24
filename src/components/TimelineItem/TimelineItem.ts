import { LitElement, html } from 'lit';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './TimelineItem.styles.js';

/** タイムラインの項目。heading・metaと本文をslotで受け取る。 */
export class OmiTimelineItem extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  protected render(): TemplateResult {
    return html`<article part="base"><div class="head"><div class="title"><slot name="heading"></slot><slot name="badge"></slot></div><slot name="meta"></slot></div><div class="body"><slot></slot></div></article>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-timeline-item': OmiTimelineItem; } }
