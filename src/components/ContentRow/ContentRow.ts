import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './ContentRow.styles.js';

export type ContentRowSize = 'md' | 'sm';

/** 記事・登壇などの一覧行。リンクは外側のネイティブ要素で指定する。 */
export class OmiContentRow extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ reflect: true, useDefault: true }) accessor size: ContentRowSize = 'md';
  @property({ reflect: true, useDefault: true }) accessor arrow = '→';

  protected render(): TemplateResult {
    return html`<article part="base">
      <slot name="index"></slot>
      <div class="copy" part="content">
        <slot name="meta"></slot><slot name="heading"></slot><slot name="description"></slot><slot name="tags"></slot><slot></slot>
      </div>
      <span class="arrow" aria-hidden="true">${this.arrow}</span>
    </article>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-content-row': OmiContentRow; } }
