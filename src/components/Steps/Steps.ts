import { LitElement, html } from 'lit';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Steps.styles.js';

/** 順序と内容はネイティブのol/liで管理する。各手順に任意のHTMLを含められる。 */
export class OmiSteps extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];

  protected render(): TemplateResult { return html`<slot></slot>`; }
}

declare global { interface HTMLElementTagNameMap { 'omi-steps': OmiSteps; } }
