import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './TagList.styles.js';

export type TagListSize = 'sm' | 'md' | 'lg';

/** ネイティブのul/olを受け取り、タグの折り返しと余白を揃える。 */
export class OmiTagList extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ reflect: true, useDefault: true }) accessor size: TagListSize = 'md';
  protected render(): TemplateResult { return html`<slot></slot>`; }
}

declare global { interface HTMLElementTagNameMap { 'omi-tag-list': OmiTagList; } }
