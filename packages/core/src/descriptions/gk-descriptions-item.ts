import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { descriptionsItemStyles } from "./gk-descriptions-item.styles.js";

/** Internal event: `span` changed. Handled (and stopped) by `gk-descriptions`. */
export const GK_DESCRIPTIONS_ITEM_CHANGE_EVENT = "gk-descriptions-item-change";

/** Coerces a `span` value (number, string attribute, anything) to an integer >= 1. */
export function normalizeSpan(value: unknown): number {
  const n = Math.trunc(Number(value));
  if (!Number.isFinite(n)) return 1;
  return Math.max(1, n);
}

@customElement("gk-descriptions-item")
export class GkDescriptionsItem extends LitElement {
  static styles = descriptionsItemStyles;

  /** Label text. The `label` slot overrides it. */
  @property()
  label = "";

  /** Number of columns this item occupies (clamped to >= 1 and to the parent `column`). */
  @property({ type: Number })
  span = 1;

  /** `span` coerced to an integer >= 1. */
  get resolvedSpan(): number {
    return normalizeSpan(this.span);
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute("role")) this.setAttribute("role", "listitem");
  }

  protected updated(changed: Map<PropertyKey, unknown>) {
    if (changed.has("span")) {
      this.dispatchEvent(
        new CustomEvent(GK_DESCRIPTIONS_ITEM_CHANGE_EVENT, { bubbles: true, composed: false }),
      );
    }
  }

  /** Whether a light DOM child is assigned to the named slot. */
  private hasLabelSlot(): boolean {
    return Array.from(this.children).some((child) => child.getAttribute("slot") === "label");
  }

  private onSlotChange = () => {
    this.requestUpdate();
  };

  render() {
    const hasLabel = Boolean(this.label) || this.hasLabelSlot();
    return html`
      <div part="label" ?hidden=${!hasLabel} @slotchange=${this.onSlotChange}>
        <slot name="label">${this.label}</slot>
      </div>
      <div part="value"><slot></slot></div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-descriptions-item": GkDescriptionsItem;
  }
}
