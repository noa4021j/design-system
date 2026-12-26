import { LitElement, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Callout.styles.js';

export type CalloutKind = 'note' | 'tip' | 'warn' | 'danger';
const kinds = new Set<unknown>(['note', 'tip', 'warn', 'danger']);

/**
 * 補足・ヒント・注意・危険を伝える領域。
 * @tag omi-callout
 * @slot - 本文。
 * @slot label - ラベルを置き換える内容。
 * @csspart base - 外枠。
 * @csspart label - ラベル。
 * @csspart body - 本文。
 * @cssprop --omi-callout-color - 状態色。
 * @cssprop --omi-callout-bg - 背景色。
 */
export class OmiCallout extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  static properties = {
    kind: { type: String, reflect: true },
    label: { type: String, noAccessor: true },
  };

  private _kind: CalloutKind = 'note';
  @state() private accessor hasLabel = false;

  /** 情報の種類。範囲外の値はnoteとして扱う。 */
  get kind(): CalloutKind { return this._kind; }
  set kind(value: CalloutKind) { this._kind = kinds.has(value) ? value : 'note'; }

  /** 未指定時は種類の大文字表記。空文字列ではラベルを省略する。 */
  get label(): string { return this.getAttribute('label') ?? this.kind.toUpperCase(); }
  set label(value: string | null | undefined) {
    const attribute = value == null ? null : String(value);
    if (this.getAttribute('label') !== attribute) {
      if (attribute === null) this.removeAttribute('label');
      else this.setAttribute('label', attribute);
    }
    this.requestUpdate();
  }

  private onLabelChange(event: Event): void {
    this.hasLabel = (event.currentTarget as HTMLSlotElement).assignedElements().length > 0;
  }

  protected render(): TemplateResult {
    const className = this.kind === 'note' ? 'omi-callout' : `omi-callout omi-callout--${this.kind}`;
    return html`
      <div class=${className} part="base" role="note" aria-labelledby=${this.label || this.hasLabel ? 'label' : nothing}>
        <span id="label" class="omi-callout__label" part="label" ?hidden=${!this.label && !this.hasLabel}>
          <slot name="label" @slotchange=${this.onLabelChange}>${this.label}</slot>
        </span>
        <div class="omi-callout__body" part="body"><slot></slot></div>
      </div>
    `;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-callout': OmiCallout; } }
