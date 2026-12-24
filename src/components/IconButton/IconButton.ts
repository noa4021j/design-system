import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './IconButton.styles.js';

export type IconButtonSize = 'sm' | 'md' | 'lg';

/** ネイティブのリンクまたはボタンを装飾する。名前・無効状態・イベントは利用側の要素が持つ。 */
export class OmiIconButton extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ reflect: true, useDefault: true }) accessor size: IconButtonSize = 'md';

  protected render(): TemplateResult {
    return html`<slot></slot>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-icon-button': OmiIconButton; } }
