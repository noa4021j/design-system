import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './DetailRow.styles.js';

export type DetailRowVariant = 'stack' | 'inline';

/** ラベルと内容を並べる行。技術スタック・学歴・年別一覧などに使用する。 */
export class OmiDetailRow extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ reflect: true, useDefault: true }) accessor variant: DetailRowVariant = 'stack';

  protected render(): TemplateResult {
    return html`<div part="base">
      <slot name="label"></slot><div class="content" part="content"><slot></slot></div><slot name="meta"></slot>
    </div>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-detail-row': OmiDetailRow; } }
