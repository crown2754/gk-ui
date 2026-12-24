import { LitElement, html, css } from "lit";
import { customElement } from "lit/decorators.js";

@customElement("gk-layout-header")
export class GkLayoutHeader extends LitElement {
  static styles = css`
    :host {
      display: block;
      box-sizing: border-box;
      flex-shrink: 0;
      min-height: 56px;
      padding: 0 1.25rem;
      color: var(--gk-color-on-surface, rgb(31, 34, 37));
      background: var(--gk-color-surface, #fff);
      border-bottom: 1px solid var(--gk-color-border, rgb(224, 224, 230));
      font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
      line-height: 56px;
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-layout-header": GkLayoutHeader;
  }
}
