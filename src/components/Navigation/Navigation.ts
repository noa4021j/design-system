import { LitElement, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Navigation.styles.js';

/** 現在位置は利用側のネイティブリンクの aria-current で指定する。 */
export class OmiNavigation extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ attribute: 'aria-label', reflect: true }) accessor ariaLabel: string | null = null;

  protected render(): TemplateResult {
    return html`<nav part="base" aria-label=${this.ariaLabel ?? nothing}><slot></slot></nav>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-navigation': OmiNavigation; } }
