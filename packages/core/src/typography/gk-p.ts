import { LitElement, html } from "lit";
import { customElement } from "lit/decorators.js";
import { pStyles } from "./gk-p.styles.js";

@customElement("gk-p")
export class GkP extends LitElement {
  static styles = pStyles;

  render() {
    return html`<p part="base"><slot></slot></p>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-p": GkP;
  }
}
