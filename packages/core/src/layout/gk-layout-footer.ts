import { LitElement, html, css } from "lit";
import { customElement } from "lit/decorators.js";

@customElement("gk-layout-footer")
export class GkLayoutFooter extends LitElement {
  static styles = css`
    :host {
      display: block;
      box-sizing: border-box;
      flex-shrink: 0;
      padding: 0.75rem 1.25rem;
      color: var(--gk-color-on-surface-muted, rgb(118, 124, 130));
      background: var(--gk-color-surface, #fff);
      border-top: 1px solid var(--gk-color-border, rgb(224, 224, 230));
      font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-layout-footer": GkLayoutFooter;
  }
}
