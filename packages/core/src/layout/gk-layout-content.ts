import { LitElement, html, css } from "lit";
import { customElement } from "lit/decorators.js";

@customElement("gk-layout-content")
export class GkLayoutContent extends LitElement {
  static styles = css`
    :host {
      display: block;
      box-sizing: border-box;
      flex: 1;
      min-width: 0;
      min-height: 0;
      padding: 1.25rem;
      color: var(--gk-color-on-surface, rgb(31, 34, 37));
      background: var(--gk-color-surface, #fff);
      font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-layout-content": GkLayoutContent;
  }
}
