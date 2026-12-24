import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { textStyles } from "./gk-text.styles.js";

export type GkTextType = "default" | "secondary" | "success" | "warning" | "error";

@customElement("gk-text")
export class GkText extends LitElement {
  static styles = textStyles;

  @property({ reflect: true })
  type: GkTextType = "default";

  @property({ type: Boolean, reflect: true })
  strong = false;

  @property({ type: Boolean, reflect: true })
  italic = false;

  @property({ type: Boolean, reflect: true })
  underline = false;

  @property({ type: Boolean, reflect: true })
  delete = false;

  @property({ type: Boolean, reflect: true })
  code = false;

  @property({ type: Boolean, reflect: true })
  ellipsis = false;

  render() {
    return html`<span
      part="base"
      class=${classMap({ "is-ellipsis": this.ellipsis })}
      ><slot></slot
    ></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-text": GkText;
  }
}
