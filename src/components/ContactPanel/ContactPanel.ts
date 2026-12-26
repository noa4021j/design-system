import { LitElement, html } from 'lit';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './ContactPanel.styles.js';

/** アクションを促すパネル。表示内容はすべてslotから受け取る。 */
export class OmiContactPanel extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  protected render(): TemplateResult {
    return html`<section part="base">
      <div class="content">
        <slot name="eyebrow"></slot><slot name="heading"></slot><slot></slot>
        <div class="actions" part="actions"><slot name="actions"></slot></div>
      </div>
    </section>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-contact-panel': OmiContactPanel; } }
