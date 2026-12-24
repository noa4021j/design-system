import { LitElement, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './SectionHeading.styles.js';

export type SectionHeadingVariant = 'line' | 'simple';

/** セクションのタイトル。見出しレベルはslotted HTMLで指定する。 */
export class OmiSectionHeading extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ reflect: true, useDefault: true }) accessor number = '';
  @property({ reflect: true, useDefault: true }) accessor variant: SectionHeadingVariant = 'line';

  protected render(): TemplateResult {
    return html`<div part="base">
      ${this.number ? html`<span class="number" aria-hidden="true">${this.number} —</span>` : nothing}
      <slot></slot><span class="rule" aria-hidden="true"></span>
      ${this.variant === 'line' && this.number ? html`<span class="mark" aria-hidden="true">${this.number}</span>` : nothing}
      <slot name="actions"></slot>
    </div>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-section-heading': OmiSectionHeading; } }
