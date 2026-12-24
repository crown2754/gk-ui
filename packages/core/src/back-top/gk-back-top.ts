import { LitElement, html, svg } from "lit";
import { customElement, property } from "lit/decorators.js";
import { prefersZh } from "../internal/field.js";
import { backTopStyles } from "./gk-back-top.styles.js";

function toNumber(value: unknown, fallback: number) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

@customElement("gk-back-top")
export class GkBackTop extends LitElement {
  static styles = backTopStyles;

  @property({ type: Number, reflect: true, attribute: "visibility-height" })
  visibilityHeight = 400;

  @property({ type: Number, reflect: true })
  right = 40;

  @property({ type: Number, reflect: true })
  bottom = 40;

  @property({ type: Boolean, reflect: true })
  visible = false;

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("scroll", this.onScroll, true);
    this.updateVisibility();
  }

  disconnectedCallback() {
    window.removeEventListener("scroll", this.onScroll, true);
    super.disconnectedCallback();
  }

  protected willUpdate() {
    this.visibilityHeight = Math.max(0, toNumber(this.visibilityHeight, 400));
    this.right = toNumber(this.right, 40);
    this.bottom = toNumber(this.bottom, 40);
  }

  protected updated() {
    this.style.setProperty("--gk-back-top-right", `${this.right}px`);
    this.style.setProperty("--gk-back-top-bottom", `${this.bottom}px`);
  }

  private onScroll = () => {
    this.updateVisibility();
  };

  updateVisibility() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    this.visible = y >= this.visibilityHeight;
  }

  private onClick = (e: Event) => {
    e.stopPropagation();
    window.scrollTo({ top: 0, behavior: "smooth" });
    this.dispatchEvent(
      new CustomEvent("click", {
        bubbles: true,
        composed: true,
      }),
    );
  };

  render() {
    return html`
      <button
        type="button"
        part="base"
        aria-label=${prefersZh(this) ? "回到頂部" : "Back to top"}
        @click=${this.onClick}
      >
        ${svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.5 5.5 12l1.4 1.4L11 9.3V19h2V9.3l4.1 4.1L18.5 12z"/></svg>`}
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-back-top": GkBackTop;
  }
}
