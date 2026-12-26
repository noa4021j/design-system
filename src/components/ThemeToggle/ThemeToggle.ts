import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './ThemeToggle.styles.js';

export type Theme = 'light' | 'dark';

/** テーマの切り替えをイベントで通知する。documentやlocalStorageは変更しない。 */
export class OmiThemeToggle extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ reflect: true, useDefault: true }) accessor theme: Theme = 'light';
  @property({ reflect: true, useDefault: true }) accessor label = 'テーマ切替';

  private toggle(): void {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    this.dispatchEvent(new CustomEvent<{ theme: Theme }>('theme-change', {
      detail: { theme: this.theme }, bubbles: true, composed: true,
    }));
  }

  protected render(): TemplateResult {
    return html`<button part="base" type="button" aria-label=${this.label} aria-pressed=${this.theme === 'dark' ? 'true' : 'false'} @click=${this.toggle}>${this.theme === 'dark' ? '◑' : '◐'}</button>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-theme-toggle': OmiThemeToggle; } }
