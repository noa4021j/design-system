import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './TableOfContents.styles.js';

/** 同じページへのリンクを受け取り、表示中のセクションにaria-currentを設定する。 */
export class OmiTableOfContents extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ attribute: 'aria-label', reflect: true }) accessor ariaLabel: string | null = null;
  private stopObserving: (() => void) | undefined;

  connectedCallback(): void {
    super.connectedCallback();
    void this.updateComplete.then(() => { if (this.isConnected) this.observeSections(); });
  }

  disconnectedCallback(): void {
    this.stopObserving?.();
    this.stopObserving = undefined;
    super.disconnectedCallback();
  }

  private observeSections(): void {
    this.stopObserving?.();
    this.stopObserving = undefined;
    if (!this.isConnected) return;
    const links = Array.from(this.querySelectorAll<HTMLAnchorElement>(':scope > a[href]'));
    const doc = this.ownerDocument;
    const view = doc.defaultView;
    if (!view) return;
    const targets = new Map<HTMLElement, HTMLAnchorElement>();
    for (const link of links) {
      try {
        const url = new URL(link.href);
        if (url.origin !== view.location.origin || url.pathname !== view.location.pathname || url.search !== view.location.search || !url.hash) continue;
        const element = doc.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (element) targets.set(element, link);
      } catch { /* A malformed reference is left as a native link. */ }
    }
    if (targets.size === 0) return;
    const active = (element: HTMLElement) => {
      for (const link of links) {
        if (link === targets.get(element)) link.setAttribute('aria-current', 'location');
        else if (link.getAttribute('aria-current') === 'location') link.removeAttribute('aria-current');
      }
    };
    const choose = () => {
      const offset = view.innerHeight * 0.25;
      const sections = Array.from(targets.keys());
      const previous = sections.filter(element => element.getBoundingClientRect().top <= offset);
      const next = previous.at(-1) ?? sections[0];
      if (next) active(next);
    };
    choose();
    // The observation line is based on viewport height, not CSS percentage root margins.
    let frame: number | undefined;
    const schedule = () => {
      if (frame !== undefined) return;
      frame = view.requestAnimationFrame(() => { frame = undefined; choose(); });
    };
    view.addEventListener('scroll', schedule, { passive: true, capture: true });
    view.addEventListener('resize', schedule);
    view.addEventListener('hashchange', schedule);
    this.stopObserving = () => {
      view.removeEventListener('scroll', schedule, true);
      view.removeEventListener('resize', schedule);
      view.removeEventListener('hashchange', schedule);
      if (frame !== undefined) view.cancelAnimationFrame(frame);
    };
  }

  protected render(): TemplateResult {
    return html`<nav part="base" aria-label=${this.ariaLabel ?? 'Table of contents'}><slot @slotchange=${this.observeSections}></slot></nav>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-table-of-contents': OmiTableOfContents; } }
