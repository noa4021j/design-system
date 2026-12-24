import { LitElement, html } from 'lit';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Header.styles.js';

/** スティッキーなヘッダー。ナビゲーション、メタ情報、アクションをslotで構成する。 */
export class OmiHeader extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];

  protected render(): TemplateResult {
    return html`<header part="base">
      <div class="meta" part="meta"><slot name="meta"></slot></div>
      <div class="navigation" part="navigation"><slot name="navigation"></slot></div>
      <div class="actions" part="actions"><slot name="actions"></slot></div>
    </header>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-header': OmiHeader; } }
