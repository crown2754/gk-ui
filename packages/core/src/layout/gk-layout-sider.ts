import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";

function toPx(value: unknown, fallback: number) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(0, n) : fallback;
}

@customElement("gk-layout-sider")
export class GkLayoutSider extends LitElement {
  static styles = css`
    :host {
      display: block;
      box-sizing: border-box;
      flex-shrink: 0;
      width: var(--gk-layout-sider-width, 272px);
      overflow: auto;
      color: var(--gk-color-on-surface, rgb(31, 34, 37));
      background: var(--gk-color-surface, #fff);
      border-right: 1px solid var(--gk-color-border, rgb(224, 224, 230));
      font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
      transition: width 180ms ease;
    }
  `;

  @property({ type: Number, reflect: true })
  width = 272;

  @property({ type: Number, reflect: true, attribute: "collapsed-width" })
  collapsedWidth = 48;

  @property({ type: Boolean, reflect: true })
  collapsed = false;

  protected willUpdate() {
    this.width = toPx(this.width, 272);
    this.collapsedWidth = toPx(this.collapsedWidth, 48);
  }

  protected updated() {
    const next = this.collapsed ? this.collapsedWidth : this.width;
    this.style.setProperty("--gk-layout-sider-width", `${next}px`);
  }

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-layout-sider": GkLayoutSider;
  }
}
