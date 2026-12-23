import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { collapseItemStyles } from "./gk-collapse-item.styles.js";

let idCounter = 0;

@customElement("gk-collapse-item")
export class GkCollapseItem extends LitElement {
  static styles = collapseItemStyles;

  /** Identifier used by the parent `gk-collapse` `value` array. */
  @property()
  value = "";

  @property()
  heading = "";

  /** Managed by the parent when inside `gk-collapse`; works standalone too. */
  @property({ type: Boolean, reflect: true })
  open = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Set by the parent `gk-collapse` when the whole group is disabled. */
  @property({ type: Boolean, attribute: false })
  groupDisabled = false;

  private readonly uid = ++idCounter;
  private readonly headerId = `gk-collapse-item-${this.uid}-header`;
  private readonly bodyId = `gk-collapse-item-${this.uid}-body`;

  /** The header `<button>` inside the shadow root. */
  get headerButton(): HTMLButtonElement | null {
    return this.renderRoot?.querySelector<HTMLButtonElement>("[part='header']") ?? null;
  }

  /** True when this item or its parent group is disabled. */
  get isDisabled(): boolean {
    return this.disabled || this.groupDisabled;
  }

  focus(options?: FocusOptions) {
    const button = this.headerButton;
    if (button) button.focus(options);
    else super.focus(options);
  }

  private onToggle = () => {
    if (this.isDisabled) return;
    this.open = !this.open;
    this.dispatchEvent(
      new CustomEvent("change", {
        detail: { open: this.open },
        bubbles: true,
        composed: true,
      }),
    );
  };

  render() {
    const open = this.open;
    return html`
      <button
        part="header"
        type="button"
        id=${this.headerId}
        aria-expanded=${open ? "true" : "false"}
        aria-controls=${this.bodyId}
        ?disabled=${this.isDisabled}
        @click=${this.onToggle}
      >
        <span part="title"><slot name="heading">${this.heading}</slot></span>
        <span part="extra"><slot name="extra"></slot></span>
        <svg
          part="chevron"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M9 6l6 6-6 6"></path>
        </svg>
      </button>
      <div class="panel ${open ? "open" : ""}" ?inert=${!open}>
        <div class="clip">
          <div
            part="body"
            id=${this.bodyId}
            role="region"
            aria-labelledby=${this.headerId}
          >
            <slot></slot>
          </div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-collapse-item": GkCollapseItem;
  }
}
