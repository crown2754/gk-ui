import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { timelineStyles } from "./gk-timeline.styles.js";
import "./gk-timeline-item.js";
import type { GkTimelineItem } from "./gk-timeline-item.js";

export type GkTimelineSize = "sm" | "md";

@customElement("gk-timeline")
export class GkTimeline extends LitElement {
  static styles = timelineStyles;

  /**
   * Flip the visual order (last DOM item on top) with `flex-direction: column-reverse`.
   * DOM and reading order are unchanged.
   */
  @property({ type: Boolean, reflect: true })
  reverse = false;

  @property({ reflect: true })
  size: GkTimelineSize = "md";

  private syncQueued = false;
  private mutationObserver: MutationObserver | undefined;

  connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute("role")) this.setAttribute("role", "list");
    if (typeof MutationObserver !== "undefined") {
      this.mutationObserver = new MutationObserver(this.onMutation);
      this.mutationObserver.observe(this, { childList: true });
    }
    this.scheduleSync();
  }

  disconnectedCallback() {
    this.mutationObserver?.disconnect();
    this.mutationObserver = undefined;
    super.disconnectedCallback();
  }

  private items(): GkTimelineItem[] {
    return Array.from(this.children).filter(
      (child): child is GkTimelineItem => child.localName === "gk-timeline-item",
    );
  }

  private onMutation = () => {
    this.scheduleSync();
  };

  private onSlotChange = () => {
    this.scheduleSync();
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

  private syncChildren() {
    const items = this.items();
    // The visually last item is the first DOM item when reversed.
    const lastIndex = this.reverse ? 0 : items.length - 1;
    items.forEach((item, index) => {
      item.last = index === lastIndex;
      item.size = this.size;
    });
  }

  protected updated() {
    this.syncChildren();
  }

  render() {
    return html`<slot @slotchange=${this.onSlotChange}></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-timeline": GkTimeline;
  }
}
