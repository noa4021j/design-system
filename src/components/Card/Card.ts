import { LitElement } from 'lit';
import { property, state } from 'lit/decorators.js';
import { html, literal } from 'lit/static-html.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Card.styles.js';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type CardVariant = 'default' | 'plain' | 'ruled' | 'link';
const headings = { 1: literal`h1`, 2: literal`h2`, 3: literal`h3`, 4: literal`h4`, 5: literal`h5`, 6: literal`h6` };

/**
 * 見出し・本文・フッターを持つ情報のまとまり。
 * @tag omi-card
 * @slot - 本文。
 * @slot heading - 見出しを置き換える内容。
 * @slot footer - フッター。
 * @csspart base - 外枠。
 * @csspart heading - 意味的な見出し要素。
 * @csspart body - 本文。
 * @csspart footer - フッター。
 * @cssprop --omi-card-bg - 背景色。
 */
export class OmiCard extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  static properties = {
    headingLevel: {
      attribute: 'heading-level',
      type: Number,
      reflect: true,
      // Let the setter validate the original attribute spelling before coercion.
      converter: (value: string | null) => value,
    },
  };

  @property({ reflect: true, useDefault: true }) accessor heading = '';
  @property({ reflect: true, useDefault: true }) accessor variant: CardVariant = 'default';

  private _headingLevel: HeadingLevel = 2;
  @state() private accessor hasHeading = false;
  @state() private accessor hasFooter = false;

  /** 見出しレベル。1〜6以外は2として扱う。 */
  get headingLevel(): HeadingLevel { return this._headingLevel; }
  set headingLevel(value: HeadingLevel | `${HeadingLevel}`) {
    this._headingLevel = /^[1-6]$/.test(String(value)) ? Number(value) as HeadingLevel : 2;
  }

  private onSlotChange(event: Event): void {
    const slot = event.currentTarget as HTMLSlotElement;
    const key = slot.name === 'heading' ? 'hasHeading' : 'hasFooter';
    this[key] = slot.assignedElements().length > 0;
  }

  protected render(): TemplateResult {
    const tag = headings[this.headingLevel];
    return html`
      <div class="omi-card" part="base">
        <slot name="marker"></slot>
        <slot name="eyebrow"></slot>
        <${tag} class="omi-card__title" part="heading" ?hidden=${!this.heading && !this.hasHeading}>
          <slot name="heading" @slotchange=${this.onSlotChange}>${this.heading}</slot>
        </${tag}>
        <div class="omi-card__body" part="body"><slot></slot></div>
        <div class="omi-card__footer" part="footer" ?hidden=${!this.hasFooter}>
          <slot name="footer" @slotchange=${this.onSlotChange}></slot>
        </div>
      </div>
    `;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-card': OmiCard; } }
