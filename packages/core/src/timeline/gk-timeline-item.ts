import { LitElement, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { timelineItemStyles } from "./gk-timeline-item.styles.js";
import type { GkTimelineSize } from "./gk-timeline.js";

export type GkTimelineItemType = "default" | "brand" | "success" | "warning" | "danger";
export type GkTimelineItemTimestampPlacement = "top" | "bottom";

@customElement("gk-timeline-item")
export class GkTimelineItem extends LitElement {
  static styles = timelineItemStyles;

  /** Muted text shown above or below the content. The `timestamp` slot overrides it. */
  @property()
  timestamp = "";

  /** Where the timestamp goes relative to the content. */
  @property({ attribute: "timestamp-placement", reflect: true })
  timestampPlacement: GkTimelineItemTimestampPlacement = "bottom";

  @property({ reflect: true })
  type: GkTimelineItemType = "default";

  /** Ring-style dot (transparent fill). */
  @property({ type: Boolean, reflect: true })
  hollow = false;

  /** Set by the parent `gk-timeline`: hides the line below this item. */
  @property({ type: Boolean, reflect: true })
  last = false;

  /** Set by the parent `gk-timeline`. */
  @property({ reflect: true })
  size: GkTimelineSize = "md";

  connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute("role")) this.setAttribute("role", "listitem");
  }

  /** Whether a light DOM child is assigned to the named slot (or default slot when `null`). */
  private hasSlotted(name: string | null): boolean {
    for (const node of Array.from(this.childNodes)) {
      if (node.nodeType === 1) {
        const slot = (node as Element).getAttribute("slot");
        if ((slot || null) === name) return true;
      } else if (node.nodeType === 3 && name === null) {
        if ((node.textContent ?? "").trim()) return true;
      }
    }
    return false;
  }

  private onSlotChange = () => {
    this.requestUpdate();
  };

  render() {
    const placeTop = this.timestampPlacement === "top";
    const hasTimestamp = Boolean(this.timestamp) || this.hasSlotted("timestamp");
    const timestamp = html`<div
      part="timestamp"
      class=${placeTop ? "top" : "bottom"}
      ?hidden=${!hasTimestamp}
    >
      <slot name="timestamp">${this.timestamp}</slot>
    </div>`;
    return html`
      <div part="base" @slotchange=${this.onSlotChange}>
        <div part="rail" aria-hidden="true">
          <span part="dot" class=${this.hasSlotted("dot") ? "custom" : ""}>
            <slot name="dot"></slot>
          </span>
          ${this.last ? nothing : html`<span part="line"></span>`}
        </div>
        <div part="content">
          ${placeTop ? timestamp : nothing}
          <div part="body" ?hidden=${!this.hasSlotted(null)}>
            <slot></slot>
          </div>
          ${placeTop ? nothing : timestamp}
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-timeline-item": GkTimelineItem;
  }
}
