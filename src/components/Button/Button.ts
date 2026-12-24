import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Button.styles.js';

export type ButtonVariant = 'primary' | 'secondary';

/** リンクまたはボタンをそのまま受け取り、意味・属性・イベントを維持する。 */
export class OmiButton extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ reflect: true, useDefault: true }) accessor variant: ButtonVariant = 'primary';

  protected render(): TemplateResult { return html`<slot></slot>`; }
}

declare global { interface HTMLElementTagNameMap { 'omi-button': OmiButton; } }
