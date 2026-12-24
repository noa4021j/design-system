import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult } from 'lit';
import baseStyles from '../../shared/base.styles.js';
import styles from './Clock.styles.js';

/** タイムゾーンを指定できる時計。datetimeを指定すると固定時刻を表示する。 */
export class OmiClock extends LitElement {
  static styles: CSSResultGroup = [baseStyles, styles];
  @property({ attribute: 'time-zone', reflect: true, useDefault: true }) accessor timeZone = 'UTC';
  @property({ reflect: true, useDefault: true }) accessor label = '';
  @property({ reflect: true, useDefault: true }) accessor datetime = '';
  @state() private accessor timestamp = 0;
  private timer: ReturnType<typeof setInterval> | undefined;

  connectedCallback(): void {
    super.connectedCallback();
    this.start();
  }

  disconnectedCallback(): void {
    this.stop();
    super.disconnectedCallback();
  }

  protected updated(changed: PropertyValues<this>): void {
    if (changed.has('datetime')) this.start();
  }

  private start(): void {
    this.stop();
    if (!this.isConnected || this.datetime) return;
    this.timestamp = Date.now();
    this.timer = setInterval(() => { this.timestamp = Date.now(); }, 1000);
  }

  private stop(): void {
    if (this.timer !== undefined) clearInterval(this.timer);
    this.timer = undefined;
  }

  protected render(): TemplateResult {
    const date = this.datetime ? new Date(this.datetime) : new Date(this.timestamp || Date.now());
    let value = '--:--:--';
    let iso: string | typeof nothing = nothing;
    if (!Number.isNaN(date.getTime())) {
      iso = date.toISOString();
      try {
        value = new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZone: this.timeZone,
        }).format(date);
      } catch { /* An unsupported time zone is displayed as unavailable. */ }
    }
    return html`<time part="base" datetime=${iso}>${value}${this.label ? ' ' + this.label : ''}</time>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'omi-clock': OmiClock; } }
