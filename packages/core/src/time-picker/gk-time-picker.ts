import { LitElement, html, nothing, render, svg } from "lit";
import { customElement, property } from "lit/decorators.js";
import { markOwnedSize, prefersZh } from "../internal/field.js";
import { computeFixedPanelPosition } from "../date-picker/date-utils.js";
import {
  TIME_PICKER_PANEL_STYLE_ID,
  timePickerPanelCssText,
  timePickerStyles,
} from "./gk-time-picker.styles.js";

export type GkTimePickerSize = "sm" | "md" | "lg";
export type GkTimePickerStatus = "success" | "warning" | "error" | "";
export type GkTimePickerFormat = "HH:mm:ss" | "HH:mm";

const HMS_RE = /^(\d{2}):(\d{2}):(\d{2})$/;
const HM_RE = /^(\d{2}):(\d{2})$/;

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function usesSeconds(format: string) {
  return format !== "HH:mm";
}

function isValidPickerTime(value: string, format: string) {
  if (usesSeconds(format)) {
    const m = HMS_RE.exec(value);
    if (!m) return false;
    return Number(m[1]) <= 23 && Number(m[2]) <= 59 && Number(m[3]) <= 59;
  }
  const m = HM_RE.exec(value);
  if (!m) return false;
  return Number(m[1]) <= 23 && Number(m[2]) <= 59;
}

function parsePickerTime(value: string, format: string) {
  if (!isValidPickerTime(value, format)) return null;
  const [h, m, s] = value.split(":").map(Number);
  return { h, m, s: Number.isFinite(s) ? s : 0 };
}

function formatPickerTime(h: number, m: number, s: number, format: string) {
  return usesSeconds(format)
    ? `${pad2(h)}:${pad2(m)}:${pad2(s)}`
    : `${pad2(h)}:${pad2(m)}`;
}

@customElement("gk-time-picker")
export class GkTimePicker extends LitElement {
  static styles = timePickerStyles;

  @property()
  value = "";

  @property({ reflect: true })
  format: GkTimePickerFormat | string = "HH:mm:ss";

  @property({ reflect: true })
  size: GkTimePickerSize = "md";

  @property()
  placeholder = "";

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  clearable = false;

  @property({ type: Boolean, reflect: true })
  round = false;

  @property({ reflect: true })
  status: GkTimePickerStatus = "";

  @property({ type: Boolean, reflect: true })
  open = false;

  private lastValid = "";
  private panel: HTMLDivElement | null = null;
  private listenersBound = false;
  private positionListenersBound = false;
  private draftH = 0;
  private draftM = 0;
  private draftS = 0;

  override attributeChangedCallback(
    name: string,
    old: string | null,
    value: string | null,
  ) {
    super.attributeChangedCallback(name, old, value);
    markOwnedSize(this, name);
  }

  connectedCallback() {
    super.connectedCallback();
    this.coerceValue();
    if (this.open && !this.disabled) this.ensurePanel();
  }

  disconnectedCallback() {
    this.teardownPanel();
    super.disconnectedCallback();
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has("value") || changed.has("format")) {
      this.coerceValue();
    }
    if (this.disabled && this.open) this.open = false;
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("open")) {
      if (this.open) this.ensurePanel();
      else this.teardownPanel();
    } else if (this.open) {
      this.renderPanel();
      this.positionPanel();
    }
  }

  private coerceValue() {
    if (this.value === "") {
      this.lastValid = "";
      return;
    }
    if (isValidPickerTime(this.value, this.format)) {
      this.lastValid = this.value;
      return;
    }
    this.value = this.lastValid;
  }

  private setOpen(next: boolean) {
    if (this.disabled) next = false;
    if (this.open === next) return;
    if (next) this.syncDraftFromValue();
    this.open = next;
    this.dispatchEvent(
      new CustomEvent("gk-open-change", {
        detail: { open: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitValue(next: string) {
    this.value = next;
    this.lastValid = next;
    this.dispatchEvent(
      new CustomEvent("input", {
        detail: { value: next },
        bubbles: true,
        composed: true,
      }),
    );
    this.dispatchEvent(
      new CustomEvent("change", {
        detail: { value: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private syncDraftFromValue() {
    const parsed = parsePickerTime(this.value, this.format);
    this.draftH = parsed?.h ?? 0;
    this.draftM = parsed?.m ?? 0;
    this.draftS = parsed?.s ?? 0;
  }

  private commitDraft() {
    const next = formatPickerTime(
      this.draftH,
      this.draftM,
      this.draftS,
      this.format,
    );
    if (next === this.value) return;
    this.emitValue(next);
  }

  private onTriggerClick = (e: Event) => {
    if (this.disabled) return;
    const t = e.target as HTMLElement | null;
    if (t?.closest?.("[part='clear']")) return;
    this.setOpen(!this.open);
  };

  private onClearClick = (e: Event) => {
    e.stopPropagation();
    if (this.disabled) return;
    this.emitValue("");
    this.setOpen(false);
  };

  private onDocumentClick = (e: MouseEvent) => {
    if (!this.open) return;
    const path = e.composedPath();
    if (path.includes(this) || (this.panel && path.includes(this.panel))) {
      return;
    }
    this.setOpen(false);
  };

  private onDocumentKeydown = (e: KeyboardEvent) => {
    if (!this.open) return;
    if (e.key === "Escape") this.setOpen(false);
  };

  private onViewportChange = () => {
    if (this.open) this.positionPanel();
  };

  private ensurePanel() {
    if (this.disabled) return;
    this.syncDraftFromValue();
    if (!document.getElementById(TIME_PICKER_PANEL_STYLE_ID)) {
      const styleEl = document.createElement("style");
      styleEl.id = TIME_PICKER_PANEL_STYLE_ID;
      styleEl.textContent = timePickerPanelCssText;
      document.head.appendChild(styleEl);
    }
    if (!this.panel) {
      this.panel = document.createElement("div");
      this.panel.className = "gk-time-picker-panel";
      this.panel.setAttribute("part", "panel");
      document.body.appendChild(this.panel);
    }
    this.renderPanel();
    this.positionPanel();
    this.bindListeners();
  }

  private teardownPanel() {
    this.unbindListeners();
    if (this.panel) {
      render(nothing, this.panel);
      this.panel.remove();
      this.panel = null;
    }
    if (!document.querySelector(".gk-time-picker-panel")) {
      document.getElementById(TIME_PICKER_PANEL_STYLE_ID)?.remove();
    }
  }

  private bindListeners() {
    if (!this.listenersBound) {
      document.addEventListener("click", this.onDocumentClick, true);
      document.addEventListener("keydown", this.onDocumentKeydown, true);
      this.listenersBound = true;
    }
    if (!this.positionListenersBound) {
      window.addEventListener("scroll", this.onViewportChange, true);
      window.addEventListener("resize", this.onViewportChange);
      this.positionListenersBound = true;
    }
  }

  private unbindListeners() {
    if (this.listenersBound) {
      document.removeEventListener("click", this.onDocumentClick, true);
      document.removeEventListener("keydown", this.onDocumentKeydown, true);
      this.listenersBound = false;
    }
    if (this.positionListenersBound) {
      window.removeEventListener("scroll", this.onViewportChange, true);
      window.removeEventListener("resize", this.onViewportChange);
      this.positionListenersBound = false;
    }
  }

  private positionPanel() {
    if (!this.panel) return;
    const base = this.shadowRoot?.querySelector(
      "[part='base']",
    ) as HTMLElement | null;
    const trigger = (base ?? this).getBoundingClientRect();
    const panelRect = this.panel.getBoundingClientRect();
    const { top, left } = computeFixedPanelPosition({
      trigger,
      panelWidth: panelRect.width || this.panel.offsetWidth || 180,
      panelHeight: panelRect.height || this.panel.offsetHeight || 200,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    });
    this.panel.style.top = `${top}px`;
    this.panel.style.left = `${left}px`;
  }

  private pickUnit(unit: "hour" | "minute" | "second", n: number) {
    if (unit === "hour") this.draftH = n;
    if (unit === "minute") this.draftM = n;
    if (unit === "second") this.draftS = n;
    this.commitDraft();
    this.renderPanel();
  }

  private renderPanel() {
    if (!this.panel) return;
    const hours = Array.from({ length: 24 }, (_, i) => i);
    const minutes = Array.from({ length: 60 }, (_, i) => i);
    const seconds = Array.from({ length: 60 }, (_, i) => i);
    const showSeconds = usesSeconds(this.format);
    render(
      html`
        <div class="gk-tp-cols">
          <div class="gk-tp-col" data-unit="hour">
            ${hours.map(
              (h) => html`<button
                type="button"
                data-unit="hour"
                data-value=${h}
                class=${h === this.draftH ? "is-selected" : ""}
                ?data-selected=${h === this.draftH}
                @click=${() => this.pickUnit("hour", h)}
              >
                ${pad2(h)}
              </button>`,
            )}
          </div>
          <div class="gk-tp-col" data-unit="minute">
            ${minutes.map(
              (m) => html`<button
                type="button"
                data-unit="minute"
                data-value=${m}
                class=${m === this.draftM ? "is-selected" : ""}
                ?data-selected=${m === this.draftM}
                @click=${() => this.pickUnit("minute", m)}
              >
                ${pad2(m)}
              </button>`,
            )}
          </div>
          ${showSeconds
            ? html`<div class="gk-tp-col" data-unit="second">
                ${seconds.map(
                  (s) => html`<button
                    type="button"
                    data-unit="second"
                    data-value=${s}
                    class=${s === this.draftS ? "is-selected" : ""}
                    ?data-selected=${s === this.draftS}
                    @click=${() => this.pickUnit("second", s)}
                  >
                    ${pad2(s)}
                  </button>`,
                )}
              </div>`
            : nothing}
        </div>
      `,
      this.panel,
    );
  }

  private clockIcon() {
    return svg`
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"
        />
      </svg>
    `;
  }

  private clearIcon() {
    return svg`
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"
        />
      </svg>
    `;
  }

  private get showClearButton() {
    return this.clearable && !this.disabled && this.value.length > 0;
  }

  private emptyPlaceholder() {
    if (this.placeholder) return this.placeholder;
    return prefersZh(this) ? "選擇時間" : "Pick a time";
  }

  render() {
    const empty = !this.value;
    return html`
      <div
        part="base"
        role="combobox"
        tabindex=${this.disabled ? -1 : 0}
        aria-expanded=${this.open ? "true" : "false"}
        aria-haspopup="dialog"
        aria-disabled=${this.disabled ? "true" : "false"}
        @click=${this.onTriggerClick}
        @keydown=${(e: KeyboardEvent) => {
          if (this.disabled) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this.setOpen(!this.open);
          }
        }}
      >
        <span part="input" ?data-empty=${empty}
          >${this.value || this.emptyPlaceholder()}</span
        >
        <span part="suffix">
          ${this.showClearButton
            ? html`<button
                type="button"
                part="clear"
                aria-label=${prefersZh(this) ? "清除" : "Clear"}
                @click=${this.onClearClick}
              >
                ${this.clearIcon()}
              </button>`
            : nothing}
          ${this.clockIcon()}
        </span>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-time-picker": GkTimePicker;
  }
}
