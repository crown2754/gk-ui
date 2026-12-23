import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { descriptionsStyles } from "./gk-descriptions.styles.js";
import { GK_DESCRIPTIONS_ITEM_CHANGE_EVENT, normalizeSpan } from "./gk-descriptions-item.js";

export type GkDescriptionsSize = "sm" | "md" | "lg";
export type GkDescriptionsLayout = "horizontal" | "vertical";

const DEFAULT_COLUMN = 3;

@customElement("gk-descriptions")
export class GkDescriptions extends LitElement {
  static styles = descriptionsStyles;

  /** Heading text. The `title` slot overrides it. */
  @property()
  override title = "";

  /** Number of columns (items per row). Coerced with `Number()`, minimum 1. */
  @property({ type: Number })
  column = DEFAULT_COLUMN;

  /** Table-like grid with cell borders and a tinted label cell. */
  @property({ type: Boolean, reflect: true })
  bordered = false;

  @property({ reflect: true })
  size: GkDescriptionsSize = "md";

  /** `vertical` puts the label above the value. */
  @property({ reflect: true })
  layout: GkDescriptionsLayout = "horizontal";

  /** Append ":" after labels (non-bordered horizontal layout only). */
  @property({ type: Boolean, reflect: true })
  colon = false;

  /** CSS length of the label column (horizontal layout only). */
  @property({ attribute: "label-width" })
  labelWidth = "";

  private syncQueued = false;
  private mutationObserver: MutationObserver | undefined;
  private autoLabel = false;

  connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute("role")) this.setAttribute("role", "list");
    this.addEventListener(GK_DESCRIPTIONS_ITEM_CHANGE_EVENT, this.onItemChange);
    if (typeof MutationObserver !== "undefined") {
      this.mutationObserver = new MutationObserver(this.onMutation);
      this.mutationObserver.observe(this, { childList: true });
    }
  }

  disconnectedCallback() {
    this.removeEventListener(GK_DESCRIPTIONS_ITEM_CHANGE_EVENT, this.onItemChange);
    this.mutationObserver?.disconnect();
    this.mutationObserver = undefined;
    super.disconnectedCallback();
  }

  /** `column` coerced to an integer >= 1 (attributes and Vue bindings may pass strings). */
  get columnCount(): number {
    const n = Math.trunc(Number(this.column));
    if (!Number.isFinite(n)) return DEFAULT_COLUMN;
    return Math.max(1, n);
  }

  private items(): HTMLElement[] {
    return Array.from(this.children).filter(
      (child): child is HTMLElement => child.localName === "gk-descriptions-item",
    );
  }

  private onMutation = () => {
    this.scheduleSync();
  };

  private onItemChange = (event: Event) => {
    event.stopPropagation();
    this.scheduleSync();
  };

  private onSlotChange = () => {
    this.scheduleSync();
    this.requestUpdate();
  };

  private scheduleSync() {
    if (this.syncQueued) return;
    this.syncQueued = true;
    queueMicrotask(() => {
      this.syncQueued = false;
      if (!this.isConnected) return;
      this.syncChildren();
    });
  }

  /**
   * Gives each item `grid-column: span N` with N = min(span, column). In bordered mode the
   * last item of every row is stretched to fill the row so no empty gap cell shows the line color.
   */
  private syncChildren() {
    const columns = this.columnCount;
    const items = this.items();
    const spans = items.map((item) => {
      const raw = (item as HTMLElement & { span?: unknown }).span ?? item.getAttribute("span");
      return Math.min(normalizeSpan(raw), columns);
    });
    if (this.bordered) {
      let used = 0;
      spans.forEach((span, index) => {
        if (used + span > columns) {
          spans[index - 1] += columns - used;
          used = 0;
        }
        used += span;
      });
      if (spans.length > 0) spans[spans.length - 1] += columns - used;
    }
    items.forEach((item, index) => {
      item.style.gridColumn = `span ${spans[index]}`;
    });
  }

  /** Whether a light DOM child is assigned to the named slot. */
  private hasSlotted(name: string): boolean {
    return Array.from(this.children).some((child) => child.getAttribute("slot") === name);
  }

  protected updated() {
    this.syncChildren();
    // Name the list after its title unless the author supplied their own aria-label.
    if (this.title && (!this.hasAttribute("aria-label") || this.autoLabel)) {
      this.setAttribute("aria-label", this.title);
      this.autoLabel = true;
    } else if (!this.title && this.autoLabel) {
      this.removeAttribute("aria-label");
      this.autoLabel = false;
    }
  }

  render() {
    const hasTitle = Boolean(this.title) || this.hasSlotted("title");
    const hasExtra = this.hasSlotted("extra");
    const style = [
      `--_columns: ${this.columnCount}`,
      this.labelWidth && this.layout !== "vertical" ? `--_label-width: ${this.labelWidth}` : "",
    ]
      .filter(Boolean)
      .join("; ");
    return html`
      <div part="base" @slotchange=${this.onSlotChange}>
        <div part="header" ?hidden=${!hasTitle && !hasExtra}>
          <div part="title" ?hidden=${!hasTitle}><slot name="title">${this.title}</slot></div>
          <div part="extra" ?hidden=${!hasExtra}><slot name="extra"></slot></div>
        </div>
        <div part="grid" style=${style}><slot></slot></div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-descriptions": GkDescriptions;
  }
}
