import { LitElement, html, type PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Tabs.styles.js';

let sequence = 0;

/** tab slotにbutton、panel slotに対応するHTMLを同じ順序で渡す。 */
export class OmiTabs extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ attribute: 'selected-index', type: Number, reflect: true, useDefault: true }) accessor selectedIndex = 0;
  @property({ attribute: 'aria-label', reflect: true }) accessor ariaLabel: string | null = null;
  private tabs: HTMLButtonElement[] = [];
  private panels: HTMLElement[] = [];

  protected updated(changed: PropertyValues<this>): void {
    if (changed.has('selectedIndex')) this.syncTabs();
  }

  private ensureId(element: HTMLElement): string {
    if (!element.id) {
      let id: string;
      do { id = `omi-tab-${++sequence}`; } while (this.ownerDocument.getElementById(id));
      element.id = id;
    }
    return element.id;
  }

  private syncTabs(): void {
    const tabs = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="tab"]')?.assignedElements() ?? [];
    const panels = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="panel"]')?.assignedElements() ?? [];
    const buttons = tabs.filter((tab): tab is HTMLButtonElement => tab.localName === 'button');
    const elements = panels.filter((panel): panel is HTMLElement => panel instanceof HTMLElement);
    const count = Math.min(buttons.length, elements.length);
    this.tabs = buttons.slice(0, count);
    this.panels = elements.slice(0, count);
    const enabled = this.tabs.map((tab, index) => tab.disabled ? -1 : index).filter(index => index >= 0);
    const active = enabled.includes(this.selectedIndex) ? this.selectedIndex : enabled[0] ?? -1;
    if (this.selectedIndex !== active) this.selectedIndex = active;
    this.tabs.forEach((tab, index) => {
      const panel = this.panels[index];
      tab.setAttribute('type', 'button');
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', this.ensureId(panel));
      tab.setAttribute('aria-selected', String(index === active));
      tab.tabIndex = index === active ? 0 : -1;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', this.ensureId(tab));
      if (!panel.hasAttribute('tabindex')) panel.tabIndex = 0;
      panel.hidden = index !== active;
    });
  }

  private clickedTab(event: Event): number {
    const path = event.composedPath();
    return this.tabs.findIndex(tab => path.includes(tab));
  }

  private select(index: number, focus = false): void {
    const tab = this.tabs[index];
    if (!tab || tab.disabled) return;
    const changed = this.selectedIndex !== index;
    this.selectedIndex = index;
    this.syncTabs();
    if (focus) tab.focus();
    if (changed) this.dispatchEvent(new CustomEvent('tab-change', {
      detail: { selectedIndex: index }, bubbles: true, composed: true,
    }));
  }

  private onClick(event: MouseEvent): void { this.select(this.clickedTab(event)); }

  private onKeydown(event: KeyboardEvent): void {
    const current = this.clickedTab(event);
    if (current < 0) return;
    const enabled = this.tabs.map((tab, index) => tab.disabled ? -1 : index).filter(index => index >= 0);
    const position = enabled.indexOf(current);
    if (position < 0) return;
    const rtl = this.ownerDocument.defaultView?.getComputedStyle(this).direction === 'rtl';
    let next: number;
    switch (event.key) {
      case 'Home': next = enabled[0]; break;
      case 'End': next = enabled[enabled.length - 1]; break;
      case 'ArrowLeft': next = enabled[(position + (rtl ? 1 : -1) + enabled.length) % enabled.length]; break;
      case 'ArrowRight': next = enabled[(position + (rtl ? -1 : 1) + enabled.length) % enabled.length]; break;
      default: return;
    }
    event.preventDefault();
    this.select(next, true);
  }

  protected render(): TemplateResult {
    return html`<div part="tablist" role="tablist" aria-label=${this.ariaLabel ?? 'Tabs'} @click=${this.onClick} @keydown=${this.onKeydown}><slot name="tab" @slotchange=${this.syncTabs}></slot></div>
      <div part="panels"><slot name="panel" @slotchange=${this.syncTabs}></slot></div>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-tabs': OmiTabs; } }
