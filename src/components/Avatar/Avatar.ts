import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Avatar.styles.js';

export type AvatarSize = 'sm' | 'md' | 'lg';

/** 円形のプロフィール画像。画像と代替テキストはネイティブHTMLで渡す。 */
export class OmiAvatar extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ reflect: true, useDefault: true }) accessor size: AvatarSize = 'md';

  protected render(): TemplateResult {
    return html`<span part="base"><slot></slot></span>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-avatar': OmiAvatar; } }
