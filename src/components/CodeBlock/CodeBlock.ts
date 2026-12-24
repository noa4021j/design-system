import { LitElement, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './CodeBlock.styles.js';

/**
 * テキストまたはハイライト済みのコードを表示する枠。
 * @tag omi-code-block
 * @slot - コード。ハイライトは利用側で供給する。
 * @slot header - ヘッダーを置き換える内容。
 * @slot source - ビルド時に生成したネイティブpre要素。通常のコード表示と置き換える。
 * @csspart base - 外枠。
 * @csspart header - ヘッダー。
 * @csspart pre - フォーカス可能なスクロール領域。
 * @csspart code - コード。
 */
export class OmiCodeBlock extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];

  @property({ reflect: true, useDefault: true }) accessor language = '';
  @property({ reflect: true, useDefault: true }) accessor filename = '';
  @state() private accessor hasHeader = false;

  private onHeaderChange(event: Event): void {
    this.hasHeader = (event.currentTarget as HTMLSlotElement).assignedElements().length > 0;
  }

  protected render(): TemplateResult {
    const label = this.filename || this.language;
    return html`
      <div class="omi-codeblock" part="base">
        <div class="omi-codeblock__header" part="header" ?hidden=${!label && !this.hasHeader}>
          <slot name="header" @slotchange=${this.onHeaderChange}>${label}</slot>
        </div>
        <slot name="source"><pre part="pre" tabindex="0"><code part="code" data-language=${this.language || nothing}><slot></slot></code></pre></slot>
      </div>
    `;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-code-block': OmiCodeBlock; } }
