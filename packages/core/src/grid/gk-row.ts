import { LitElement, html, type PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";
import { rowStyles } from "./gk-row.styles.js";
import { toGridNumber } from "./grid-utils.js";

export type GkRowJustify =
  | "start"
  | "center"
  | "end"
  | "space-between"
  | "space-around"
  | "space-evenly";
export type GkRowAlign = "top" | "middle" | "bottom" | "stretch";

@customElement("gk-row")
export class GkRow extends LitElement {
  static styles = rowStyles;

  /** Horizontal gutter between columns in px. */
  @property({ type: Number })
  gutter = 0;

  @property({ reflect: true })
  justify: GkRowJustify = "start";

  @property({ reflect: true })
  align: GkRowAlign = "top";

  /** Disable wrapping (default: columns wrap onto new lines). */
  @property({ type: Boolean, reflect: true })
  nowrap = false;

  /** Gutter in px after coercion (negative / invalid values become 0). */
  get gutterPx(): number {
    const n = toGridNumber(this.gutter);
    return n == null ? 0 : Math.max(0, n);
  }

  protected willUpdate(changed: PropertyValues<this>) {
    if (changed.has("gutter")) {
      this.style.setProperty("--gk-row-gutter", `${this.gutterPx}px`);
    }
  }

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-row": GkRow;
  }
}
