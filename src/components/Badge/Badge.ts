import { LitElement, html } from 'lit';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Badge.styles.js';

/**
 * 短いラベル。
 * @tag omi-badge
 * @slot - ラベルの内容。
 * @csspart base - ラベルの外枠。
 */
export class OmiBadge extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  protected render(): TemplateResult {
    return html`<span class="omi-badge" part="base"><slot></slot></span>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-badge': OmiBadge; } }
