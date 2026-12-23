import { LitElement, html, type PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";
import { colStyles } from "./gk-col.styles.js";
import { clampGridSpan, toGridNumber } from "./grid-utils.js";

export type GkColBreakpoint = "xs" | "sm" | "md" | "lg" | "xl";

/** Min-width (px) of each breakpoint, smallest first. */
export const GK_COL_BREAKPOINTS: ReadonlyArray<readonly [GkColBreakpoint, number]> = [
  ["xs", 0],
  ["sm", 576],
  ["md", 768],
  ["lg", 992],
  ["xl", 1200],
];

type MediaListLike = {
  matches: boolean;
  addEventListener?: (type: "change", cb: () => void) => void;
  removeEventListener?: (type: "change", cb: () => void) => void;
  addListener?: (cb: () => void) => void;
  removeListener?: (cb: () => void) => void;
};

@customElement("gk-col")
export class GkCol extends LitElement {
  static styles = colStyles;

  @property({ type: Number })
  span = 24;

  @property({ type: Number })
  offset = 0;

  @property({ type: Number })
  order = 0;

  @property({ type: Number })
  xs?: number;

  @property({ type: Number })
  sm?: number;

  @property({ type: Number })
  md?: number;

  @property({ type: Number })
  lg?: number;

  @property({ type: Number })
  xl?: number;

  private mediaLists: Array<[GkColBreakpoint, MediaListLike]> = [];

  private onMediaChange = () => {
    this.requestUpdate();
  };

  private get hasResponsive() {
    return GK_COL_BREAKPOINTS.some(([bp]) => toGridNumber(this[bp]) != null);
  }

  /**
   * The span in effect: the value of the largest matching breakpoint that has
   * a value (min-width based, mobile first), otherwise `span`.
   */
  get effectiveSpan(): number {
    for (let i = this.mediaLists.length - 1; i >= 0; i--) {
      const [bp, mql] = this.mediaLists[i];
      const value = toGridNumber(this[bp]);
      if (value != null && mql.matches) return clampGridSpan(value);
    }
    const base = toGridNumber(this.span);
    return clampGridSpan(base == null ? 24 : base);
  }

  get effectiveOffset(): number {
    const n = toGridNumber(this.offset);
    return clampGridSpan(n == null ? 0 : n);
  }

  get effectiveOrder(): number {
    return toGridNumber(this.order) ?? 0;
  }

  connectedCallback() {
    super.connectedCallback();
    this.syncMedia();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribeMedia();
  }

  private subscribeMedia() {
    if (this.mediaLists.length || typeof window === "undefined") return;
    if (typeof window.matchMedia !== "function") return;
    for (const [bp, min] of GK_COL_BREAKPOINTS) {
      const mql = window.matchMedia(`(min-width: ${min}px)`) as unknown as MediaListLike | null;
      if (!mql) continue;
      if (typeof mql.addEventListener === "function") {
        mql.addEventListener("change", this.onMediaChange);
      } else if (typeof mql.addListener === "function") {
        mql.addListener(this.onMediaChange);
      }
      this.mediaLists.push([bp, mql]);
    }
  }

  private unsubscribeMedia() {
    for (const [, mql] of this.mediaLists) {
      if (typeof mql.removeEventListener === "function") {
        mql.removeEventListener("change", this.onMediaChange);
      } else if (typeof mql.removeListener === "function") {
        mql.removeListener(this.onMediaChange);
      }
    }
    this.mediaLists = [];
  }

  /** Listen to media queries only while a responsive prop is set. */
  private syncMedia() {
    if (this.hasResponsive) this.subscribeMedia();
    else this.unsubscribeMedia();
  }

  protected willUpdate(_changed: PropertyValues<this>) {
    this.syncMedia();
    const span = this.effectiveSpan;
    this.style.setProperty("--_gk-col-span", String(span));
    this.style.setProperty("--_gk-col-offset", String(this.effectiveOffset));
    this.style.setProperty("--_gk-col-order", String(this.effectiveOrder));
    this.toggleAttribute("data-gk-hidden", span === 0);
  }

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-col": GkCol;
  }
}
