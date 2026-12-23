import { LitElement, html, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { dividerStyles } from "./gk-divider.styles.js";

export type GkDividerDirection = "horizontal" | "vertical";
export type GkDividerTitlePlacement = "left" | "center" | "right";
export type GkDividerSize = "sm" | "md" | "lg";

@customElement("gk-divider")
export class GkDivider extends LitElement {
  static styles = dividerStyles;

  @property({ reflect: true })
  direction: GkDividerDirection = "horizontal";

  @property({ attribute: "title-placement", reflect: true })
  titlePlacement: GkDividerTitlePlacement = "center";

  @property({ type: Boolean, reflect: true })
  dashed = false;

  @property({ reflect: true })
  size: GkDividerSize = "md";

  @state()
  private hasLabel = false;

  connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute("role")) this.setAttribute("role", "separator");
  }

  protected willUpdate(changed: PropertyValues<this>) {
    if (changed.has("direction")) {
      if (this.direction === "vertical") {
        this.setAttribute("aria-orientation", "vertical");
      } else {
        this.removeAttribute("aria-orientation");
      }
    }
  }

  protected updated(changed: PropertyValues<this>) {
    // The slot is re-created when direction toggles; re-sync label detection.
    if (changed.has("direction")) this.syncLabel();
  }

  private syncLabel() {
    const slot = this.shadowRoot?.querySelector(
      "slot",
    ) as HTMLSlotElement | null;
    this.hasLabel = slot ? this.slotHasContent(slot) : false;
  }

  private slotHasContent(slot: HTMLSlotElement) {
    return slot.assignedNodes({ flatten: true }).some((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        return Boolean(node.textContent?.trim());
      }
      return node.nodeType === Node.ELEMENT_NODE;
    });
  }

  private onSlotChange = (event: Event) => {
    this.hasLabel = this.slotHasContent(event.target as HTMLSlotElement);
  };

  protected firstUpdated() {
    this.syncLabel();
  }

  render() {
    if (this.direction === "vertical") {
      return html`<span part="line"></span>`;
    }

    const showLabel = this.hasLabel;
    const placement = this.titlePlacement;
    const beforeShort = showLabel && placement === "left";
    const afterShort = showLabel && placement === "right";

    return html`
      <span part="line" class=${beforeShort ? "short" : ""}></span>
      <slot
        part="label"
        ?hidden=${!showLabel}
        @slotchange=${this.onSlotChange}
      ></slot>
      <span
        part="line"
        class=${afterShort ? "short" : ""}
        ?hidden=${!showLabel}
      ></span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-divider": GkDivider;
  }
}
