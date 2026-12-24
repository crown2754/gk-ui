import { LitElement, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { affixStyles } from "./gk-affix.styles.js";

function toNumber(value: unknown, fallback: number) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

@customElement("gk-affix")
export class GkAffix extends LitElement {
  static styles = affixStyles;

  @property({ type: Number, reflect: true, attribute: "offset-top" })
  offsetTop = 0;

  @property({ type: Boolean, reflect: true })
  affixed = false;

  @state()
  private placeholderHeight = 0;

  @state()
  private fixedLeft = 0;

  @state()
  private fixedWidth = 0;

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("scroll", this.onScroll, true);
    window.addEventListener("resize", this.onScroll);
    this.updatePosition();
  }

  disconnectedCallback() {
    window.removeEventListener("scroll", this.onScroll, true);
    window.removeEventListener("resize", this.onScroll);
    super.disconnectedCallback();
  }

  protected firstUpdated() {
    this.updatePosition();
  }

  protected updated() {
    const placeholder = this.shadowRoot?.querySelector(
      "[part='placeholder']",
    ) as HTMLElement | null;
    const base = this.shadowRoot?.querySelector(
      "[part='base']",
    ) as HTMLElement | null;
    if (!placeholder || !base) return;
    placeholder.style.height = this.affixed ? `${this.placeholderHeight}px` : "";
    if (this.affixed) {
      base.style.top = `${toNumber(this.offsetTop, 0)}px`;
      base.style.left = `${this.fixedLeft}px`;
      base.style.width = `${this.fixedWidth}px`;
    } else {
      base.style.top = "";
      base.style.left = "";
      base.style.width = "";
    }
  }

  private onScroll = () => {
    this.updatePosition();
  };

  updatePosition() {
    this.offsetTop = toNumber(this.offsetTop, 0);
    const rect = this.getBoundingClientRect();
    const shouldAffix = rect.top <= this.offsetTop && rect.height > 0;
    if (shouldAffix) {
      this.placeholderHeight = rect.height;
      this.fixedLeft = rect.left;
      this.fixedWidth = rect.width;
    }
    if (this.affixed !== shouldAffix) {
      this.affixed = shouldAffix;
      this.dispatchEvent(
        new CustomEvent("change", {
          detail: { affixed: shouldAffix },
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  render() {
    return html`
      <div part="placeholder">
        <div part="base"><slot></slot></div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-affix": GkAffix;
  }
}
