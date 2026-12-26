import { LitElement, html } from 'lit';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Footer.styles.js';

/** フッターの表示枠。著作権表記やリンクを利用側から受け取る。 */
export class OmiFooter extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  protected render(): TemplateResult {
    return html`<footer part="base">
      <div class="inner"><div class="build" part="build"><slot name="build"></slot></div>
        <div class="row"><div part="copyright"><slot></slot></div>
          <nav part="links" aria-label="Footer"><slot name="links"></slot></nav>
        </div>
      </div>
    </footer>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-footer': OmiFooter; } }
