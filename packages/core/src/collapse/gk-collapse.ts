import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { PropertyValues } from "lit";
import { collapseStyles } from "./gk-collapse.styles.js";
import type { GkCollapseItem } from "./gk-collapse-item.js";

export type GkCollapseSize = "sm" | "md" | "lg";

const valueConverter = {
  fromAttribute(value: string | null): string[] {
    if (!value) return [];
    return value
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
  },
  toAttribute(value: string[]): string {
    return value.join(",");
  },
};

@customElement("gk-collapse")
export class GkCollapse extends LitElement {
  static styles = collapseStyles;

  /** `value` of the open items. Accepts `value="a,b"` as an attribute. */
  @property({ converter: valueConverter })
  value: string[] = [];

  /** Only one item can be open at a time. */
  @property({ type: Boolean, reflect: true })
  accordion = false;

  @property({ reflect: true })
  size: GkCollapseSize = "md";

  @property({ type: Boolean, reflect: true })
  bordered = true;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("change", this.onInnerChange, true);
    this.addEventListener("keydown", this.onKeyDown);
  }

  disconnectedCallback() {
    this.removeEventListener("change", this.onInnerChange, true);
    this.removeEventListener("keydown", this.onKeyDown);
    super.disconnectedCallback();
  }

  private items(): GkCollapseItem[] {
    return Array.from(this.children).filter(
      (child): child is GkCollapseItem => child.localName === "gk-collapse-item",
    );
  }

  /** Item key: its `value`, or its index when no value is set. */
  private key(item: GkCollapseItem, index: number): string {
    return item.value || item.getAttribute("value") || String(index);
  }

  private keyOf(item: GkCollapseItem): string {
    return this.key(item, this.items().indexOf(item));
  }

  private onInnerChange = (event: Event) => {
    if (event.target === this) return;
    const item = event.target as GkCollapseItem;
    if (!this.items().includes(item)) return;
    event.stopImmediatePropagation();
    if (this.disabled || item.isDisabled) {
      // Revert any optimistic toggle.
      this.syncItems();
      return;
    }
    const key = this.keyOf(item);
    let next: string[];
    if (item.open) {
      next = this.accordion ? [key] : [...this.value.filter((v) => v !== key), key];
    } else {
      next = this.value.filter((v) => v !== key);
    }
    this.value = next;
    this.syncItems();
    this.dispatchEvent(
      new CustomEvent("change", {
        detail: { value: [...this.value] },
        bubbles: true,
        composed: true,
      }),
    );
  };

  private onKeyDown = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const items = this.items();
    const current = items.find((item) => item.headerButton === event.composedPath()[0]);
    if (!current) return;
    const enabled = items.filter((item) => !item.isDisabled);
    if (!enabled.length) return;

    let target: GkCollapseItem | undefined;
    if (event.key === "Home") {
      target = enabled[0];
    } else if (event.key === "End") {
      target = enabled[enabled.length - 1];
    } else {
      const step = event.key === "ArrowDown" ? 1 : -1;
      const start = items.indexOf(current);
      for (let i = 1; i <= items.length; i++) {
        const candidate = items[(start + step * i + items.length * i) % items.length];
        if (!candidate.isDisabled) {
          target = candidate;
          break;
        }
      }
    }
    if (!target) return;
    event.preventDefault();
    target.focus();
  };

  private syncItems() {
    const open = new Set(this.value);
    this.items().forEach((item, index) => {
      item.open = open.has(this.key(item, index));
      item.groupDisabled = this.disabled;
    });
  }

  private onSlotChange = () => {
    this.syncItems();
  };

  protected willUpdate(changed: PropertyValues) {
    if (
      (changed.has("value") || changed.has("accordion")) &&
      this.accordion &&
      this.value.length > 1
    ) {
      this.value = [this.value[0]];
    }
  }

  protected updated() {
    this.syncItems();
  }

  render() {
    return html`
      <div part="base" class=${this.bordered ? "bordered" : ""}>
        <slot @slotchange=${this.onSlotChange}></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-collapse": GkCollapse;
  }
}
