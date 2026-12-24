import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './MediaCard.styles.js';

export type MediaCardVariant = 'work' | 'featured' | 'compact';

/** メディア付きカード。遷移がある場合、利用側でネイティブaに包む。 */
export class OmiMediaCard extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ reflect: true, useDefault: true }) accessor variant: MediaCardVariant = 'work';

  protected render(): TemplateResult {
    return html`<article part="base">
      <slot name="cover"></slot>
      <div class="info" part="info">
        <div class="copy"><slot name="heading"></slot><slot></slot><slot name="description"></slot></div>
        <div class="meta" part="meta"><slot name="meta"></slot><slot name="action"></slot></div>
      </div>
    </article>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-media-card': OmiMediaCard; } }
