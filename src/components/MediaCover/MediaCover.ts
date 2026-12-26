import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './MediaCover.styles.js';

export type MediaCoverSize = 'sm' | 'md' | 'lg' | 'detail';

/** 画像またはプレースホルダー。index・label slotで画像に情報を重ねる。 */
export class OmiMediaCover extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ reflect: true, useDefault: true }) accessor size: MediaCoverSize = 'md';
  @property({ reflect: true, useDefault: true }) accessor placeholder = '';

  protected render(): TemplateResult {
    return html`<div class="cover" part="base">
      <div class="image" part="image"><slot><span>${this.placeholder}</span></slot></div>
      <slot name="index"></slot><slot name="label"></slot>
    </div>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-media-cover': OmiMediaCover; } }
