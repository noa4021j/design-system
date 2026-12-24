import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './PageHeading.styles.js';

export type PageHeadingVariant = 'page' | 'article';

/** ページ・記事の見出し。headingには利用側のh1/h2を渡す。 */
export class OmiPageHeading extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ reflect: true, useDefault: true }) accessor variant: PageHeadingVariant = 'page';

  protected render(): TemplateResult {
    return html`<header part="base">
      <div class="content">
        <slot name="eyebrow"></slot><slot name="meta"></slot><slot name="heading"></slot><slot></slot><slot name="tags"></slot>
      </div>
      <slot name="actions"></slot>
    </header>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-page-heading': OmiPageHeading; } }
