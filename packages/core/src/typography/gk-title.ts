import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { titleStyles } from "./gk-title.styles.js";

export type GkTitleLevel = 1 | 2 | 3 | 4 | 5 | 6;

function clampLevel(value: unknown): GkTitleLevel {
  const n = Number(value);
  if (!Number.isFinite(n)) return 1;
  return Math.min(6, Math.max(1, Math.round(n))) as GkTitleLevel;
}

@customElement("gk-title")
export class GkTitle extends LitElement {
  static styles = titleStyles;

  @property({ type: Number, reflect: true })
  level: GkTitleLevel = 1;

  protected willUpdate() {
    const next = clampLevel(this.level);
    if (this.level !== next) this.level = next;
  }

  render() {
    switch (this.level) {
      case 2:
        return html`<h2 part="base"><slot></slot></h2>`;
      case 3:
        return html`<h3 part="base"><slot></slot></h3>`;
      case 4:
        return html`<h4 part="base"><slot></slot></h4>`;
      case 5:
        return html`<h5 part="base"><slot></slot></h5>`;
      case 6:
        return html`<h6 part="base"><slot></slot></h6>`;
      default:
        return html`<h1 part="base"><slot></slot></h1>`;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-title": GkTitle;
  }
}
