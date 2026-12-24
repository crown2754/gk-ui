import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { layoutStyles } from "./gk-layout.styles.js";

@customElement("gk-layout")
export class GkLayout extends LitElement {
  static styles = layoutStyles;

  @property({ type: Boolean, reflect: true, attribute: "has-sider" })
  hasSider = false;

  connectedCallback() {
    super.connectedCallback();
    this.syncSider();
  }

  protected firstUpdated() {
    this.syncSider();
  }

  private syncSider = () => {
    this.hasSider = [...this.children].some(
      (node) => node.tagName === "GK-LAYOUT-SIDER",
    );
  };

  render() {
    return html`<slot @slotchange=${this.syncSider}></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-layout": GkLayout;
  }
}
