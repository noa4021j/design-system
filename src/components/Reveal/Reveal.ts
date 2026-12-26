import { LitElement, html } from 'lit';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Reveal.styles.js';

/** 要素が表示領域に入ったとき、一度だけ表示アニメーションを行う。JSがない場合は内容を隠さない。 */
export class OmiReveal extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  private observer: IntersectionObserver | undefined;

  connectedCallback(): void {
    super.connectedCallback();
    const view = this.ownerDocument.defaultView;
    if (typeof IntersectionObserver === 'undefined' || view?.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.setAttribute('data-pending', '');
    this.observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) this.reveal();
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
    this.observer.observe(this);
  }

  disconnectedCallback(): void {
    this.reveal();
    super.disconnectedCallback();
  }

  private reveal(): void {
    this.removeAttribute('data-pending');
    this.observer?.disconnect();
    this.observer = undefined;
  }

  protected render(): TemplateResult { return html`<slot @focusin=${this.reveal}></slot>`; }
}

declare global { interface HTMLElementTagNameMap { 'omi-reveal': OmiReveal; } }
