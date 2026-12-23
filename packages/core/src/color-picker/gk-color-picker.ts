import { LitElement, html, nothing, render } from "lit";
import { customElement, property } from "lit/decorators.js";
import { markOwnedSize, prefersZh } from "../internal/field.js";
import { computeFixedPanelPosition } from "../date-picker/date-utils.js";
import {
  COLOR_PICKER_PANEL_STYLE_ID,
  colorPickerPanelCssText,
  colorPickerStyles,
} from "./gk-color-picker.styles.js";

export type GkColorPickerSize = "sm" | "md" | "lg";
export type GkColorPickerStatus = "success" | "warning" | "error" | "";

const DEFAULT_PRESETS = [
  "#d03050",
  "#f0a020",
  "#18a058",
  "#2080f0",
  "#1f2225",
  "#ffffff",
];

function normalizeHex(raw: string): string | null {
  const t = raw.trim().toLowerCase();
  const short = /^#([0-9a-f]{3})$/.exec(t);
  if (short) {
    const [r, g, b] = short[1];
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  const full = /^#([0-9a-f]{6})$/.exec(t);
  return full ? `#${full[1]}` : null;
}

@customElement("gk-color-picker")
export class GkColorPicker extends LitElement {
  static styles = colorPickerStyles;

  @property()
  value = "";

  @property({ reflect: true })
  size: GkColorPickerSize = "md";

  @property()
  placeholder = "";

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  clearable = false;

  @property({ reflect: true })
  status: GkColorPickerStatus = "";

  @property({ type: Boolean, reflect: true })
  open = false;

  @property({
    converter: {
      fromAttribute(value: string | null): string[] {
        if (!value) return [];
        try {
          const parsed = JSON.parse(value);
          return Array.isArray(parsed)
            ? parsed.filter((item) => typeof item === "string")
            : [];
        } catch {
          return value.split(",").map((s) => s.trim()).filter(Boolean);
        }
      },
      toAttribute(value: string[]): string | null {
        return value?.length ? JSON.stringify(value) : null;
      },
    },
  })
  presets: string[] = [];

  private lastValid = "";
  private panel: HTMLDivElement | null = null;
  private listenersBound = false;
  private positionListenersBound = false;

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
    if (changed.has("value")) this.coerceValue();
    if (this.disabled && this.open) this.open = false;
  }

  protected updated(changed: Map<string, unknown>) {
    this.style.setProperty(
      "--gk-color-picker-swatch",
      this.value || "transparent",
    );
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
    const next = normalizeHex(this.value);
    if (next) {
      this.lastValid = next;
      if (this.value !== next) this.value = next;
      return;
    }
    this.value = this.lastValid;
  }

  private setOpen(next: boolean) {
    if (this.disabled) next = false;
    if (this.open === next) return;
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

  private commitHex(raw: string) {
    if (raw.trim() === "") {
      if (this.value !== "") this.emitValue("");
      return;
    }
    const next = normalizeHex(raw);
    if (!next || next === this.value) return;
    this.emitValue(next);
  }

  private onTriggerClick = () => {
    if (this.disabled) return;
    this.setOpen(!this.open);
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
    if (!document.getElementById(COLOR_PICKER_PANEL_STYLE_ID)) {
      const styleEl = document.createElement("style");
      styleEl.id = COLOR_PICKER_PANEL_STYLE_ID;
      styleEl.textContent = colorPickerPanelCssText;
      document.head.appendChild(styleEl);
    }
    if (!this.panel) {
      this.panel = document.createElement("div");
      this.panel.className = "gk-color-picker-panel";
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
    if (!document.querySelector(".gk-color-picker-panel")) {
      document.getElementById(COLOR_PICKER_PANEL_STYLE_ID)?.remove();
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
      panelWidth: panelRect.width || this.panel.offsetWidth || 256,
      panelHeight: panelRect.height || this.panel.offsetHeight || 180,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    });
    this.panel.style.top = `${top}px`;
    this.panel.style.left = `${left}px`;
  }

  private activePresets() {
    const source = this.presets.length ? this.presets : DEFAULT_PRESETS;
    return source
      .map((item) => normalizeHex(item))
      .filter((item): item is string => Boolean(item));
  }

  private renderPanel() {
    if (!this.panel) return;
    const native = this.value || "#000000";
    render(
      html`
        <input
          type="color"
          part="native"
          .value=${native}
          @input=${(e: Event) =>
            this.commitHex((e.target as HTMLInputElement).value)}
        />
        <input
          part="hex"
          .value=${this.value}
          placeholder="#000000"
          @change=${(e: Event) =>
            this.commitHex((e.target as HTMLInputElement).value)}
        />
        <div class="gk-cp-presets">
          ${this.activePresets().map(
            (hex) => html`<button
              type="button"
              data-preset=${hex}
              style="background:${hex}"
              aria-label=${hex}
              @click=${() => this.commitHex(hex)}
            ></button>`,
          )}
        </div>
      `,
      this.panel,
    );
  }

  private emptyPlaceholder() {
    if (this.placeholder) return this.placeholder;
    return prefersZh(this) ? "選擇顏色" : "Pick a color";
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
        <span part="swatch"></span>
        <span part="input" ?data-empty=${empty}
          >${this.value || this.emptyPlaceholder()}</span
        >
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-color-picker": GkColorPicker;
  }
}
