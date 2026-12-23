import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import {
  notificationContainerCssText,
  notificationProviderStyles,
} from "./gk-notification-provider.styles.js";
import "./gk-notification.js";
import type {
  GkNotification,
  GkNotificationCloseDetail,
  GkNotificationCloseReason,
  GkNotificationType,
} from "./gk-notification.js";

export type GkNotificationPlacement =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left";

export interface GkNotificationOptions {
  title?: string;
  message?: string;
  /**
   * Rich body, appended to the default slot (overrides `message`). Pass a DOM
   * node you built, e.g. a `<div>` with a link or a button.
   */
  content?: Node;
  type?: GkNotificationType;
  /** Auto-close delay in ms; `0` is sticky. Defaults to 4500. */
  duration?: number;
  closable?: boolean;
  /** Defaults to the provider's `placement`. */
  placement?: GkNotificationPlacement;
  onClose?: (reason: GkNotificationCloseReason) => void;
  /**
   * Opening with the key of a notification that is still open updates it in
   * place (and restarts its timer) instead of stacking a duplicate.
   */
  key?: string;
}

export type GkNotificationUpdate = Omit<
  GkNotificationOptions,
  "placement" | "key"
>;

export interface GkNotificationHandle {
  readonly key: string;
  /** Close with reason `'api'`. No-op if it is already closed. */
  close: () => void;
  /** Patch title / message / type / duration / closable / onClose. */
  update: (patch: GkNotificationUpdate) => void;
}

type NotificationRecord = {
  key: string;
  placement: GkNotificationPlacement;
  el: GkNotification;
  onClose?: (reason: GkNotificationCloseReason) => void;
};

const PLACEMENTS: GkNotificationPlacement[] = [
  "top-right",
  "top-left",
  "bottom-right",
  "bottom-left",
];

const STYLE_ID = "gk-notification-container-style";

const providerStack: GkNotificationProvider[] = [];

export function registerNotificationProvider(p: GkNotificationProvider) {
  providerStack.push(p);
}

export function unregisterNotificationProvider(p: GkNotificationProvider) {
  const i = providerStack.lastIndexOf(p);
  if (i >= 0) providerStack.splice(i, 1);
}

export function getTopNotificationProvider():
  | GkNotificationProvider
  | undefined {
  return providerStack[providerStack.length - 1];
}

let keySeq = 0;

@customElement("gk-notification-provider")
export class GkNotificationProvider extends LitElement {
  static styles = notificationProviderStyles;

  /** Default placement for notifications opened without one. */
  @property({ reflect: true })
  placement: GkNotificationPlacement = "top-right";

  /** Max notifications visible per placement; the oldest are closed. `0` = unlimited. */
  @property({ type: Number })
  limit = 0;

  private records = new Map<string, NotificationRecord>();
  private containers = new Map<GkNotificationPlacement, HTMLDivElement>();

  /** Promote this provider to top of stack when the user interacts inside it. */
  private onActivateCapture = () => {
    unregisterNotificationProvider(this);
    registerNotificationProvider(this);
  };

  connectedCallback() {
    super.connectedCallback();
    registerNotificationProvider(this);
    this.addEventListener("focusin", this.onActivateCapture, true);
    this.addEventListener("pointerdown", this.onActivateCapture, true);
  }

  disconnectedCallback() {
    this.removeEventListener("focusin", this.onActivateCapture, true);
    this.removeEventListener("pointerdown", this.onActivateCapture, true);
    unregisterNotificationProvider(this);
    this.teardown();
    super.disconnectedCallback();
  }

  /** Number of notifications currently open on this provider. */
  get count(): number {
    return this.records.size;
  }

  /** Open a notification, or update the open one that shares `options.key`. */
  open(options: GkNotificationOptions = {}): GkNotificationHandle {
    const existing =
      options.key != null ? this.records.get(options.key) : undefined;
    if (existing) {
      this.apply(existing, options);
      existing.el.restartTimer();
      return this.handleFor(existing);
    }

    const placement = this.resolvePlacement(options.placement);
    const el = document.createElement("gk-notification") as GkNotification;
    const record: NotificationRecord = {
      key: options.key ?? `n-${++keySeq}`,
      placement,
      el,
      onClose: options.onClose,
    };
    el.closable = false;
    this.apply(record, options);
    el.addEventListener("close", (e) => {
      if (e.target !== el) return;
      this.onCardClose(record, (e as CustomEvent<GkNotificationCloseDetail>).detail);
    });

    this.records.set(record.key, record);
    this.ensureContainer(placement).appendChild(el);
    this.enforceLimit(placement);
    return this.handleFor(record);
  }

  /** Close every notification on this provider (reason `'api'`). */
  closeAll() {
    [...this.records.values()].forEach((r) => r.el.close("api"));
  }

  /** Close one notification by key (reason `'api'`). */
  close(key: string) {
    this.records.get(key)?.el.close("api");
  }

  render() {
    return html`<slot></slot>`;
  }

  private resolvePlacement(p?: string): GkNotificationPlacement {
    if (p && (PLACEMENTS as string[]).includes(p)) {
      return p as GkNotificationPlacement;
    }
    if ((PLACEMENTS as string[]).includes(this.placement)) return this.placement;
    return "top-right";
  }

  private apply(
    record: NotificationRecord,
    o: GkNotificationUpdate & { key?: string },
  ) {
    const el = record.el;
    if (o.title !== undefined) el.title = o.title;
    if (o.message !== undefined) el.message = o.message;
    if (o.content !== undefined) el.replaceChildren(o.content);
    if (o.type !== undefined) el.type = o.type;
    if (o.duration !== undefined) el.duration = o.duration;
    if (o.closable !== undefined) el.closable = o.closable;
    if (o.onClose !== undefined) record.onClose = o.onClose;
  }

  private handleFor(record: NotificationRecord): GkNotificationHandle {
    const live = () => this.records.get(record.key) === record;
    return {
      key: record.key,
      close: () => {
        if (live()) record.el.close("api");
      },
      update: (patch) => {
        if (!live()) return;
        this.apply(record, patch);
        record.el.restartTimer();
      },
    };
  }

  private onCardClose(
    record: NotificationRecord,
    detail: GkNotificationCloseDetail,
  ) {
    if (this.records.get(record.key) === record) this.records.delete(record.key);
    record.onClose?.(detail.reason);
  }

  private enforceLimit(placement: GkNotificationPlacement) {
    const limit = Number(this.limit);
    if (!(limit > 0)) return;
    const same = [...this.records.values()].filter(
      (r) => r.placement === placement,
    );
    const excess = same.length - Math.floor(limit);
    for (let i = 0; i < excess; i++) same[i].el.close("api");
  }

  private ensureContainer(placement: GkNotificationPlacement): HTMLDivElement {
    let container = this.containers.get(placement);
    if (container) return container;
    if (!document.getElementById(STYLE_ID)) {
      const styleEl = document.createElement("style");
      styleEl.id = STYLE_ID;
      styleEl.textContent = notificationContainerCssText;
      document.head.appendChild(styleEl);
    }
    container = document.createElement("div");
    container.className = `gk-notification-container gk-notification-container--${placement}`;
    document.body.appendChild(container);
    this.containers.set(placement, container);
    return container;
  }

  private teardown() {
    this.records.forEach((r) => r.el.remove());
    this.records.clear();
    this.containers.forEach((c) => c.remove());
    this.containers.clear();
    if (providerStack.length === 0) {
      document.getElementById(STYLE_ID)?.remove();
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-notification-provider": GkNotificationProvider;
  }
}
