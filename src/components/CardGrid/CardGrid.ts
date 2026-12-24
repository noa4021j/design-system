import { LitElement, html } from 'lit';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './CardGrid.styles.js';

/** カードを利用可能な幅に応じて整列する。カード自体の装飾は持たない。 */
export class OmiCardGrid extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];

  protected render(): TemplateResult { return html`<div part="base"><slot></slot></div>`; }
}

declare global { interface HTMLElementTagNameMap { 'omi-card-grid': OmiCardGrid; } }
