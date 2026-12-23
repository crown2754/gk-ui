import { LitElement, html, nothing, svg, type PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";
import { notificationStyles } from "./gk-notification.styles.js";

export type GkNotificationType = "" | "info" | "success" | "warning" | "danger";

export type GkNotificationCloseReason = "timeout" | "close-button" | "api";

export interface GkNotificationCloseDetail {
  reason: GkNotificationCloseReason;
}

/** Default auto-close delay in milliseconds. */
export const GK_NOTIFICATION_DEFAULT_DURATION = 4500;

/** Must stay slightly above the leave animation duration in the styles. */
const LEAVE_MS = 200;

const ICON_PATHS: Record<string, string> = {
  info: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z",
  success:
    "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
  warning: "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z",
  danger:
    "M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z",
};

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

@customElement("gk-notification")
export class GkNotification extends LitElement {
  static styles = notificationStyles;

  /** Heading of the notification. */
  @property()
  override title = "";

  /** Plain-text body. The default slot overrides it. */
  @property()
  message = "";

  @property({ reflect: true })
  type: GkNotificationType = "";

  /** Auto-close delay in ms. `0` keeps the notification until it is closed. */
  @property({ type: Number })
  duration: number = GK_NOTIFICATION_DEFAULT_DURATION;

  @property({ type: Boolean, reflect: true })
  closable = false;

  private timer: ReturnType<typeof setTimeout> | undefined;
  private leaveTimer: ReturnType<typeof setTimeout> | undefined;
  private remaining = 0;
  private startedAt = 0;
  private hovering = false;
  private focused = false;
  private closing = false;

  private get effectiveDuration(): number {
    const d = Number(this.duration);
    return Number.isFinite(d) ? d : GK_NOTIFICATION_DEFAULT_DURATION;
  }

  private get paused(): boolean {
    return this.hovering || this.focused;
  }

  private onMouseEnter = () => {
    this.hovering = true;
    this.pauseTimer();
  };

  private onMouseLeave = () => {
    this.hovering = false;
    this.resumeTimer();
  };

  private onFocusIn = () => {
    this.focused = true;
    this.pauseTimer();
  };

  private onFocusOut = (e: FocusEvent) => {
    const next = e.relatedTarget as Node | null;
    if (next && (this.contains(next) || this.shadowRoot?.contains(next))) return;
    this.focused = false;
    this.resumeTimer();
  };

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("mouseenter", this.onMouseEnter);
    this.addEventListener("mouseleave", this.onMouseLeave);
    this.addEventListener("focusin", this.onFocusIn);
    this.addEventListener("focusout", this.onFocusOut);
    // Re-attached after the first render: the countdown starts over.
    if (this.hasUpdated && !this.closing) this.restartTimer();
  }

  disconnectedCallback() {
    this.removeEventListener("mouseenter", this.onMouseEnter);
    this.removeEventListener("mouseleave", this.onMouseLeave);
    this.removeEventListener("focusin", this.onFocusIn);
    this.removeEventListener("focusout", this.onFocusOut);
    this.hovering = false;
    this.focused = false;
    this.clearTimer();
    if (this.leaveTimer != null) clearTimeout(this.leaveTimer);
    this.leaveTimer = undefined;
    super.disconnectedCallback();
  }

  protected updated(changed: PropertyValues<this>) {
    if (changed.has("duration")) this.restartTimer();
  }

  /** Restart the auto-close countdown from the full duration. */
  restartTimer() {
    this.clearTimer();
    if (this.closing || !this.isConnected) return;
    const d = this.effectiveDuration;
    if (d <= 0) {
      this.remaining = 0;
      return;
    }
    this.remaining = d;
    if (!this.paused) this.startTimer();
  }

  /**
   * Close the notification: fires a non-cancelable `close` event, plays the
   * leave animation and removes the element from the DOM.
   */
  close(reason: GkNotificationCloseReason = "api") {
    if (this.closing) return;
    this.closing = true;
    this.clearTimer();
    this.dispatchEvent(
      new CustomEvent<GkNotificationCloseDetail>("close", {
        detail: { reason },
        bubbles: true,
        composed: true,
      }),
    );
    this.leave();
  }

  private leave() {
    this.setAttribute("leaving", "");
    if (prefersReducedMotion() || !this.isConnected) {
      this.remove();
      return;
    }
    this.leaveTimer = setTimeout(() => {
      this.leaveTimer = undefined;
      this.remove();
    }, LEAVE_MS);
  }

  private startTimer() {
    if (this.timer != null) clearTimeout(this.timer);
    this.startedAt = Date.now();
    this.timer = setTimeout(() => {
      this.timer = undefined;
      this.close("timeout");
    }, this.remaining);
  }

  private clearTimer() {
    if (this.timer != null) clearTimeout(this.timer);
    this.timer = undefined;
  }

  private pauseTimer() {
    if (this.timer == null) return;
    const elapsed = Date.now() - this.startedAt;
    this.remaining = Math.max(1, this.remaining - elapsed);
    this.clearTimer();
  }

  private resumeTimer() {
    if (this.closing || this.paused || this.timer != null) return;
    if (this.effectiveDuration <= 0 || this.remaining <= 0) return;
    this.startTimer();
  }

  private onCloseClick = () => {
    this.close("close-button");
  };

  private renderIcon() {
    const path = ICON_PATHS[this.type];
    if (!path) return nothing;
    return svg`
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d=${path} />
      </svg>
    `;
  }

  render() {
    const assertive = this.type === "warning" || this.type === "danger";
    return html`
      <div
        part="base"
        role=${assertive ? "alert" : "status"}
        aria-live=${assertive ? "assertive" : "polite"}
        aria-atomic="true"
      >
        <div part="icon" ?hidden=${!ICON_PATHS[this.type]}>
          ${this.renderIcon()}
        </div>
        <div part="body">
          ${this.title
            ? html`<div part="title">${this.title}</div>`
            : nothing}
          <div part="content"><slot>${this.message}</slot></div>
        </div>
        ${this.closable
          ? html`<button
              type="button"
              part="close"
              aria-label="Close"
              @click=${this.onCloseClick}
            >
              ×
            </button>`
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-notification": GkNotification;
  }
}
