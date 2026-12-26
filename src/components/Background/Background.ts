import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Background.styles.js';

export type BackgroundMode = 'fixed' | 'contained';

/** グリッド・グロー・グレインによる非インタラクティブな背景装飾。 */
export class OmiBackground extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ reflect: true, useDefault: true }) accessor mode: BackgroundMode = 'fixed';

  protected render(): TemplateResult {
    return html`<div class="background" part="base" aria-hidden="true">
      <div class="grid"></div><div class="glow-a"></div><div class="glow-b"></div><div class="grain"></div>
    </div>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-background': OmiBackground; } }
