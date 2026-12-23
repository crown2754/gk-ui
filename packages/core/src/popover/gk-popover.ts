import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { computeTooltipPosition } from "../internal/float-position.js";
import {
  POPOVER_PANEL_STYLE_ID,
  popoverPanelCssText,
  popoverStyles,
} from "./gk-popover.styles.js";

export type GkPopoverPlacement = "top" | "bottom" | "left" | "right";
export type GkPopoverTrigger = "click" | "hover" | "focus" | "manual";

type SlotKind = "heading" | "content" | "footer";

type MovedNode = {
  node: Element;
  kind: SlotKind;
  /** Comment node left in the host to remember the original position. */
  marker: Comment;
};

const SLOT_KINDS: SlotKind[] = ["heading", "content", "footer"];

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button",
  "input:not([type='hidden'])",
  "select",
  "textarea",
  "summary",
  "[contenteditable]:not([contenteditable='false'])",
  "[tabindex]",
].join(",");

function isTabbable(el: Element): boolean {
  if (!el.matches(FOCUSABLE_SELECTOR)) return false;
  if ((el as HTMLElement).hidden) return false;
  if ((el as HTMLButtonElement).disabled) return false;
  const tabindex = el.getAttribute("tabindex");
  if (tabindex !== null && Number(tabindex) < 0) return false;
  return true;
}

/** First tabbable element in tree order, descending into shadow roots. */
function findFocusable(root: Element): HTMLElement | null {
  if ((root as HTMLElement).hidden) return null;
  if (isTabbable(root)) return root as HTMLElement;
  if (root.shadowRoot) {
    for (const child of Array.from(root.shadowRoot.children)) {
      const found = findFocusable(child);
      if (found) return found;
    }
  }
  for (const child of Array.from(root.children)) {
    const found = findFocusable(child);
    if (found) return found;
  }
  return null;
}

function toNumber(value: unknown, fallback: number): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

let uid = 0;

/**
 * A rich, interactive floating panel anchored to a trigger. The panel is
 * portaled to `document.body`; slotted `heading` / `content` / `footer` nodes
 * are moved into it while open and restored to their original position when it
 * closes or the element is disconnected.
 *
 * @fires open-change - User-driven visibility change; `detail: { open: boolean }`.
 * @slot - The trigger element.
 * @slot content - Rich body content (overrides the `content` prop).
 * @slot heading - Rich title (overrides the `heading` prop).
 * @slot footer - Actions row; hidden when empty.
 */
@customElement("gk-popover")
export class GkPopover extends LitElement {
  static styles = popoverStyles;

  /** Optional title row. */
  @property()
  heading = "";

  /** Plain-text body. Ignored when an element with `slot="content"` exists. */
  @property()
  content = "";

  @property({ reflect: true })
  placement: GkPopoverPlacement = "bottom";

  @property({ reflect: true })
  trigger: GkPopoverTrigger = "click";

  @property({ type: Boolean, reflect: true })
  open = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  arrow = true;

  /** CSS width of the panel. Empty means auto. */
  @property()
  width = "";

  @property({ type: Number })
  offset = 8;

  /** Hover trigger: show delay in ms. */
  @property({ type: Number })
  delay = 100;

  /** Hover trigger: hide delay in ms. */
  @property({ type: Number, attribute: "hide-delay" })
  hideDelay = 100;

  @property({ type: Boolean, attribute: "close-on-outside" })
  closeOnOutside = true;

  private readonly instanceId = `gk-popover-${++uid}`;
  private panel: HTMLDivElement | null = null;
  private headingEl: HTMLDivElement | null = null;
  private bodyEl: HTMLDivElement | null = null;
  private footerEl: HTMLDivElement | null = null;
  private arrowEl: HTMLSpanElement | null = null;
  private moved: MovedNode[] = [];
  private wiredTrigger: Element | null = null;
  private showTimer: ReturnType<typeof setTimeout> | undefined;
  private hideTimer: ReturnType<typeof setTimeout> | undefined;
  private openListenersBound = false;
  private focusPanelOnOpen = false;
  private syncing = false;

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("mouseenter", this.onMouseEnter);
    this.addEventListener("mouseleave", this.onMouseLeave);
    this.addEventListener("focusin", this.onFocusIn);
    this.addEventListener("focusout", this.onFocusOut);
    this.addEventListener("click", this.onHostClick);
    if (this.hasUpdated) {
      this.wireTrigger();
      this.syncPanel();
    }
  }

  disconnectedCallback() {
    this.removeEventListener("mouseenter", this.onMouseEnter);
    this.removeEventListener("mouseleave", this.onMouseLeave);
    this.removeEventListener("focusin", this.onFocusIn);
    this.removeEventListener("focusout", this.onFocusOut);
    this.removeEventListener("click", this.onHostClick);
    this.clearTimers();
    this.teardownPanel();
    this.unwireTrigger();
    super.disconnectedCallback();
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("open")) this.clearTimers();
    this.wireTrigger();
    this.syncPanel();
  }

  // ---------------------------------------------------------------- state

  private triggerElement(): Element | undefined {
    return Array.from(this.children).find((child) => !child.hasAttribute("slot"));
  }

  private get shouldShow() {
    return this.open && !this.disabled && this.isConnected;
  }

  private get delayMs() {
    return Math.max(0, toNumber(this.delay, 100));
  }

  private get hideDelayMs() {
    return Math.max(0, toNumber(this.hideDelay, 100));
  }

  private clearTimers() {
    if (this.showTimer !== undefined) clearTimeout(this.showTimer);
    if (this.hideTimer !== undefined) clearTimeout(this.hideTimer);
    this.showTimer = undefined;
    this.hideTimer = undefined;
  }

  /** Opens/closes from a user interaction and notifies the host. */
  private setOpenFromUser(next: boolean) {
    if (this.disabled || this.open === next) return;
    this.open = next;
    this.dispatchEvent(
      new CustomEvent("open-change", {
        detail: { open: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private scheduleShow() {
    if (this.hideTimer !== undefined) clearTimeout(this.hideTimer);
    this.hideTimer = undefined;
    if (this.open) return;
    if (this.showTimer !== undefined) clearTimeout(this.showTimer);
    const delay = this.delayMs;
    if (delay === 0) {
      this.showTimer = undefined;
      this.setOpenFromUser(true);
      return;
    }
    this.showTimer = setTimeout(() => {
      this.showTimer = undefined;
      this.setOpenFromUser(true);
    }, delay);
  }

  private scheduleHide() {
    if (this.showTimer !== undefined) clearTimeout(this.showTimer);
    this.showTimer = undefined;
    if (!this.open) return;
    if (this.hideTimer !== undefined) clearTimeout(this.hideTimer);
    const delay = this.hideDelayMs;
    if (delay === 0) {
      this.hideTimer = undefined;
      this.setOpenFromUser(false);
      return;
    }
    this.hideTimer = setTimeout(() => {
      this.hideTimer = undefined;
      this.setOpenFromUser(false);
    }, delay);
  }

  private cancelHide() {
    if (this.hideTimer !== undefined) clearTimeout(this.hideTimer);
    this.hideTimer = undefined;
  }

  // ------------------------------------------------------ trigger handlers

  private onMouseEnter = () => {
    if (this.disabled || this.trigger !== "hover") return;
    this.scheduleShow();
  };

  private onMouseLeave = () => {
    if (this.trigger !== "hover") return;
    this.scheduleHide();
  };

  private onFocusIn = () => {
    if (this.disabled || this.trigger !== "focus") return;
    this.scheduleShow();
  };

  private isInside(target: EventTarget | null) {
    return (
      target instanceof Node &&
      (this.contains(target) || (this.panel?.contains(target) ?? false))
    );
  }

  private onFocusOut = (event: FocusEvent) => {
    if (this.trigger !== "focus") return;
    if (this.isInside(event.relatedTarget)) return;
    this.scheduleHide();
  };

  private onHostClick = () => {
    if (this.disabled || this.trigger !== "click") return;
    this.clearTimers();
    const next = !this.open;
    this.focusPanelOnOpen = next;
    this.setOpenFromUser(next);
  };

  private onPanelMouseEnter = () => {
    if (this.trigger !== "hover") return;
    this.cancelHide();
  };

  private onPanelMouseLeave = () => {
    if (this.trigger !== "hover") return;
    this.scheduleHide();
  };

  private onPanelFocusIn = () => {
    if (this.trigger !== "focus") return;
    this.cancelHide();
  };

  private onPanelFocusOut = (event: FocusEvent) => {
    if (this.trigger !== "focus") return;
    if (this.isInside(event.relatedTarget)) return;
    this.scheduleHide();
  };

  private onDocumentKeydown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !this.open) return;
    this.clearTimers();
    this.setOpenFromUser(false);
    if (this.trigger === "click") {
      (this.triggerElement() as HTMLElement | undefined)?.focus?.();
    }
  };

  private onDocumentClick = (event: MouseEvent) => {
    if (this.trigger !== "click" || !this.open) return;
    if (!this.closeOnOutside) return;
    const path = event.composedPath();
    if (path.includes(this) || (this.panel && path.includes(this.panel))) {
      return;
    }
    this.setOpenFromUser(false);
  };

  private onViewportChange = () => {
    this.positionPanel();
  };

  private onSlotChange = () => {
    this.wireTrigger();
    this.syncPanel();
  };

  // ------------------------------------------------------------ aria wiring

  private wireTrigger() {
    const target = this.triggerElement() ?? null;
    if (this.wiredTrigger && this.wiredTrigger !== target) this.unwireTrigger();
    if (!target) return;
    this.wiredTrigger = target;
    target.setAttribute("aria-haspopup", "dialog");
    target.setAttribute("aria-expanded", String(this.shouldShow));
    if (this.shouldShow) target.setAttribute("aria-controls", this.instanceId);
    else target.removeAttribute("aria-controls");
  }

  private unwireTrigger() {
    const target = this.wiredTrigger;
    this.wiredTrigger = null;
    if (!target) return;
    target.removeAttribute("aria-haspopup");
    target.removeAttribute("aria-expanded");
    target.removeAttribute("aria-controls");
  }

  // ----------------------------------------------------------------- panel

  private bindOpenListeners() {
    if (this.openListenersBound) return;
    document.addEventListener("keydown", this.onDocumentKeydown, true);
    document.addEventListener("click", this.onDocumentClick, true);
    window.addEventListener("scroll", this.onViewportChange, true);
    window.addEventListener("resize", this.onViewportChange);
    this.openListenersBound = true;
  }

  private unbindOpenListeners() {
    if (!this.openListenersBound) return;
    document.removeEventListener("keydown", this.onDocumentKeydown, true);
    document.removeEventListener("click", this.onDocumentClick, true);
    window.removeEventListener("scroll", this.onViewportChange, true);
    window.removeEventListener("resize", this.onViewportChange);
    this.openListenersBound = false;
  }

  private syncPanel() {
    // Moving nodes can fire `slotchange` synchronously; do not re-enter.
    if (this.syncing) return;
    this.syncing = true;
    try {
      this.syncPanelInner();
    } finally {
      this.syncing = false;
    }
  }

  private syncPanelInner() {
    if (!this.shouldShow) {
      this.teardownPanel();
      return;
    }
    const created = this.ensurePanel();
    this.refreshPanelContent();
    this.positionPanel();
    if (created && this.focusPanelOnOpen && this.trigger === "click") {
      this.focusFirstInPanel();
    }
    if (created) this.focusPanelOnOpen = false;
  }

  private ensurePanel(): boolean {
    if (!document.getElementById(POPOVER_PANEL_STYLE_ID)) {
      const style = document.createElement("style");
      style.id = POPOVER_PANEL_STYLE_ID;
      style.textContent = popoverPanelCssText;
      document.head.appendChild(style);
    }
    this.bindOpenListeners();
    if (this.panel) return false;

    const panel = document.createElement("div");
    panel.className = "gk-popover-panel";
    panel.id = this.instanceId;
    panel.setAttribute("role", "dialog");
    panel.addEventListener("mouseenter", this.onPanelMouseEnter);
    panel.addEventListener("mouseleave", this.onPanelMouseLeave);
    panel.addEventListener("focusin", this.onPanelFocusIn);
    panel.addEventListener("focusout", this.onPanelFocusOut);

    const heading = document.createElement("div");
    heading.className = "gk-popover-panel__heading";
    heading.id = `${this.instanceId}-heading`;
    const body = document.createElement("div");
    body.className = "gk-popover-panel__body";
    const footer = document.createElement("div");
    footer.className = "gk-popover-panel__footer";
    panel.append(heading, body, footer);

    document.body.appendChild(panel);
    this.panel = panel;
    this.headingEl = heading;
    this.bodyEl = body;
    this.footerEl = footer;
    return true;
  }

  private containerFor(kind: SlotKind) {
    if (kind === "heading") return this.headingEl;
    if (kind === "footer") return this.footerEl;
    return this.bodyEl;
  }

  /** Moves newly slotted nodes into the panel and drops ones that went away. */
  private collectSlotted() {
    // Prune nodes that were removed from the panel by someone else (e.g. Vue).
    this.moved = this.moved.filter((entry) => {
      if (entry.node.parentNode === this.containerFor(entry.kind)) return true;
      entry.marker.remove();
      return false;
    });
    for (const child of Array.from(this.children)) {
      const kind = child.getAttribute("slot") as SlotKind | null;
      if (!kind || !SLOT_KINDS.includes(kind)) continue;
      const marker = document.createComment("gk-popover");
      child.before(marker);
      this.moved.push({ node: child, kind, marker });
      this.containerFor(kind)?.append(child);
    }
  }

  private nodesOf(kind: SlotKind) {
    return this.moved.filter((entry) => entry.kind === kind).map((e) => e.node);
  }

  private syncContainer(
    container: HTMLElement,
    nodes: Element[],
    fallbackText: string,
  ) {
    if (nodes.length > 0) {
      for (const child of Array.from(container.childNodes)) {
        if (!nodes.includes(child as Element)) child.remove();
      }
      for (const node of nodes) {
        if (node.parentNode !== container) container.append(node);
      }
    } else if (container.textContent !== fallbackText || container.children.length) {
      container.textContent = fallbackText;
    }
    container.hidden = nodes.length === 0 && fallbackText.trim() === "";
  }

  private refreshPanelContent() {
    const panel = this.panel;
    if (!panel || !this.headingEl || !this.bodyEl || !this.footerEl) return;
    this.collectSlotted();

    this.syncContainer(this.headingEl, this.nodesOf("heading"), this.heading ?? "");
    this.syncContainer(this.bodyEl, this.nodesOf("content"), this.content ?? "");
    this.syncContainer(this.footerEl, this.nodesOf("footer"), "");

    if (this.headingEl.hidden) panel.removeAttribute("aria-labelledby");
    else panel.setAttribute("aria-labelledby", this.headingEl.id);

    const width = typeof this.width === "string" ? this.width.trim() : "";
    panel.style.width = width;

    if (this.arrow) {
      if (!this.arrowEl) {
        const arrow = document.createElement("span");
        arrow.className = "gk-popover-panel__arrow";
        arrow.setAttribute("aria-hidden", "true");
        panel.append(arrow);
        this.arrowEl = arrow;
      }
    } else if (this.arrowEl) {
      this.arrowEl.remove();
      this.arrowEl = null;
    }
  }

  private positionPanel() {
    const panel = this.panel;
    if (!panel) return;
    const trigger = this.getBoundingClientRect();
    const rect = panel.getBoundingClientRect();
    const position = computeTooltipPosition({
      placement: this.placement,
      trigger,
      width: rect.width || panel.offsetWidth || 0,
      height: rect.height || panel.offsetHeight || 0,
      viewportWidth: window.innerWidth || document.documentElement.clientWidth || 0,
      viewportHeight:
        window.innerHeight || document.documentElement.clientHeight || 0,
      offset: Math.max(0, toNumber(this.offset, 8)),
    });
    panel.style.top = `${position.top}px`;
    panel.style.left = `${position.left}px`;
    panel.setAttribute("data-placement", position.placement);
    const arrow = this.arrowEl;
    if (arrow) {
      const vertical =
        position.placement === "left" || position.placement === "right";
      arrow.style.left = vertical ? "" : `${position.arrowX}px`;
      arrow.style.top = vertical ? `${position.arrowY}px` : "";
    }
  }

  private focusFirstInPanel() {
    const panel = this.panel;
    if (!panel) return;
    const target = findFocusable(panel);
    target?.focus();
  }

  /** Puts moved nodes back where they came from. */
  private restoreSlotted() {
    const entries = this.moved;
    this.moved = [];
    const wasSyncing = this.syncing;
    this.syncing = true; // moving nodes can fire `slotchange` synchronously
    try {
      for (const { node, marker } of entries) {
        const stillInPanel =
          !!node.parentNode &&
          (node.parentNode === this.headingEl ||
            node.parentNode === this.bodyEl ||
            node.parentNode === this.footerEl);
        if (marker.parentNode && stillInPanel) {
          marker.replaceWith(node);
        } else {
          marker.remove();
        }
      }
    } finally {
      this.syncing = wasSyncing;
    }
  }

  private teardownPanel() {
    this.unbindOpenListeners();
    this.restoreSlotted();
    if (this.panel) {
      this.panel.removeEventListener("mouseenter", this.onPanelMouseEnter);
      this.panel.removeEventListener("mouseleave", this.onPanelMouseLeave);
      this.panel.removeEventListener("focusin", this.onPanelFocusIn);
      this.panel.removeEventListener("focusout", this.onPanelFocusOut);
      this.panel.remove();
      this.panel = null;
    }
    this.headingEl = null;
    this.bodyEl = null;
    this.footerEl = null;
    this.arrowEl = null;
    if (!document.querySelector(".gk-popover-panel")) {
      document.getElementById(POPOVER_PANEL_STYLE_ID)?.remove();
    }
  }

  render() {
    return html`
      <span part="trigger"><slot @slotchange=${this.onSlotChange}></slot></span>
      <slot name="heading" @slotchange=${this.onSlotChange}></slot>
      <slot name="content" @slotchange=${this.onSlotChange}></slot>
      <slot name="footer" @slotchange=${this.onSlotChange}></slot>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-popover": GkPopover;
  }
}
