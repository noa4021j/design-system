import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './ProfileHeader.styles.js';

export type ProfileHeaderLayout = 'center' | 'split';

/** プロフィールの視覚的な構成。氏名・画像・説明・リンクは利用側で渡す。 */
export class OmiProfileHeader extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ reflect: true, useDefault: true }) accessor layout: ProfileHeaderLayout = 'center';

  protected render(): TemplateResult {
    return html`<section part="base">
      <div class="portrait" part="portrait"><slot name="avatar"></slot><slot name="details"></slot></div>
      <div class="copy" part="copy"><slot name="eyebrow"></slot><slot name="heading"></slot><slot name="subtitle"></slot><slot></slot><slot name="description"></slot><slot name="actions"></slot></div>
      <slot name="footer"></slot>
    </section>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-profile-header': OmiProfileHeader; } }
