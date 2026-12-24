import { LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { html, literal } from 'lit/static-html.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Chip.styles.js';

export type ChipVariant = 'default' | 'subtle' | 'pill';

/**
 * hrefがある場合はリンク、未指定の場合は非インタラクティブなタグ。
 * @tag omi-chip
 * @slot - タグまたはリンクの内容。
 * @csspart base - ネイティブのaまたはspan。
 */
export class OmiChip extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static properties = {
    href: { type: String, noAccessor: true },
  };

  @property({ reflect: true, useDefault: true }) accessor target = '';
  @property({ reflect: true, useDefault: true }) accessor variant: ChipVariant = 'default';
  @property({ reflect: true, useDefault: true }) accessor rel = '';
  @property({ type: Boolean, reflect: true, useDefault: true }) accessor disabled = false;
  @property({ attribute: 'aria-label', reflect: true }) accessor ariaLabel: string | null = null;

  constructor() {
    super();
    this.addEventListener('click', event => {
      if (this.disabled) { event.preventDefault(); event.stopImmediatePropagation(); }
    }, true);
  }

  // Absent href and href="" have different semantics despite the same getter.
  get href(): string { return this.getAttribute('href') ?? ''; }
  set href(value: string | null | undefined) {
    const attribute = value == null ? null : String(value);
    if (this.getAttribute('href') !== attribute) {
      if (attribute === null) this.removeAttribute('href');
      else this.setAttribute('href', attribute);
    }
    this.requestUpdate();
  }

  focus(options?: FocusOptions): void {
    if (!this.disabled && this.hasAttribute('href')) this.renderRoot?.querySelector<HTMLAnchorElement>('a')?.focus(options);
  }

  click(): void {
    if (!this.disabled) this.renderRoot?.querySelector<HTMLElement>('[part="base"]')?.click();
  }

  protected render(): TemplateResult {
    const isLink = this.hasAttribute('href');
    const tag = isLink ? literal`a` : literal`span`;
    return html`
      <${tag} class="omi-chip" part="base"
        href=${isLink && !this.disabled ? this.href : nothing}
        target=${isLink ? this.target || nothing : nothing}
        rel=${isLink ? this.rel || nothing : nothing}
        aria-label=${this.ariaLabel ?? nothing}
        aria-disabled=${this.disabled ? 'true' : nothing}
        tabindex=${this.disabled ? '-1' : nothing}><slot></slot></${tag}>
    `;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-chip': OmiChip; } }
