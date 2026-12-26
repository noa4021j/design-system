import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Pagination.styles.js';

/** 前後の操作を表すnative aまたはspanをslotで受け取る。 */
export class OmiPagination extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ attribute: 'aria-label', reflect: true }) accessor ariaLabel: string | null = null;

  protected render(): TemplateResult {
    return html`<nav part="base" aria-label=${this.ariaLabel ?? 'Pagination'}><div><slot name="previous"></slot></div><div><slot name="next"></slot></div></nav>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-pagination': OmiPagination; } }
