import { LitElement, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './SiteTitle.styles.js';

/** サイトのパスと名称を描画する。遷移先は外側のネイティブリンクで指定する。 */
export class OmiSiteTitle extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ type: Boolean, reflect: true, useDefault: true }) accessor cursor = false;

  protected render(): TemplateResult {
    return html`<span class="title" part="base"><slot name="prefix"></slot><span class="name" part="name"><slot></slot></span>${this.cursor ? html`<span class="cursor" part="cursor" aria-hidden="true">_</span>` : nothing}</span>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-site-title': OmiSiteTitle; } }
