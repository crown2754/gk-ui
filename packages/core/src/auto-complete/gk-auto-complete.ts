import { LitElement, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { markOwnedSize, prefersZh } from "../internal/field.js";
import { computeFixedPanelPosition } from "../date-picker/date-utils.js";
import {
  AUTO_COMPLETE_LIST_STYLE_ID,
  autoCompleteListCssText,
  autoCompleteStyles,
} from "./gk-auto-complete.styles.js";

export type GkAutoCompleteSize = "sm" | "md" | "lg";
export type GkAutoCompleteStatus = "success" | "warning" | "error" | "";
export type AutoCompleteOption = string | { value: string; label: string };

type NormalizedOption = { value: string; label: string };

@customElement("gk-auto-complete")
export class GkAutoComplete extends LitElement {
  static styles = autoCompleteStyles;

  @property()
  value = "";

  @property()
  placeholder = "";

  @property({ reflect: true })
  size: GkAutoCompleteSize = "md";

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ reflect: true })
  status: GkAutoCompleteStatus = "";

  @property({ type: Boolean, reflect: true })
  open = false;

  @property({
    converter: {
      fromAttribute(value: string | null): AutoCompleteOption[] {
        if (!value) return [];
        try {
          const parsed = JSON.parse(value);
          return Array.isArray(parsed) ? parsed : [];
        } catch {
          return [];
        }
      },
      toAttribute(value: AutoCompleteOption[]): string | null {
        return value?.length ? JSON.stringify(value) : null;
      },
    },
  })
  options: AutoCompleteOption[] = [];

  @state()
  private query = "";

  @state()
  private activeIndex = 0;

  private list: HTMLDivElement | null = null;
  private listenersBound = false;
  private positionListenersBound = false;
  private typing = false;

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
    this.query = this.displayQuery();
    if (this.open && !this.disabled) this.ensureList();
  }

  disconnectedCallback() {
    this.teardownList();
    super.disconnectedCallback();
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has("value") && !this.typing) {
      this.query = this.displayQuery();
    }
    if (this.disabled && this.open) this.open = false;
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("open")) {
      if (this.open) this.ensureList();
      else this.teardownList();
    } else if (this.open) {
      this.renderList();
      this.positionList();
    }
  }

  private normalizedOptions(): NormalizedOption[] {
    return (this.options ?? []).map((item) =>
      typeof item === "string"
        ? { value: item, label: item }
        : { value: item.value, label: item.label || item.value },
    );
  }

  private displayQuery() {
    const match = this.normalizedOptions().find((o) => o.value === this.value);
    return match?.label ?? this.value;
  }

  private filteredOptions() {
    const q = this.query.trim().toLowerCase();
    const opts = this.normalizedOptions();
    if (!q) return opts;
    return opts.filter(
      (o) =>
        o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q),
    );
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

  private emit(name: "input" | "change" | "search", value: string) {
    this.dispatchEvent(
      new CustomEvent(name, {
        detail: { value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private onNativeInput = (e: Event) => {
    e.stopPropagation();
    if (this.disabled) return;
    const t = e.target as HTMLInputElement;
    this.typing = true;
    this.query = t.value;
    this.value = t.value;
    this.activeIndex = 0;
    this.emit("input", this.value);
    this.emit("search", this.query);
    this.setOpen(true);
    this.typing = false;
  };

  private onFocus = () => {
    if (this.disabled) return;
    this.setOpen(true);
  };

  private pick(option: NormalizedOption) {
    this.value = option.value;
    this.query = option.label;
    this.emit("input", this.value);
    this.emit("change", this.value);
    this.setOpen(false);
  }

  private onDocumentClick = (e: MouseEvent) => {
    if (!this.open) return;
    const path = e.composedPath();
    if (path.includes(this) || (this.list && path.includes(this.list))) {
      return;
    }
    this.setOpen(false);
  };

  private onDocumentKeydown = (e: KeyboardEvent) => {
    if (!this.open) return;
    if (e.key === "Escape") this.setOpen(false);
  };

  private onInputKeydown = (e: KeyboardEvent) => {
    const visible = this.filteredOptions();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      this.setOpen(true);
      this.activeIndex = Math.min(this.activeIndex + 1, Math.max(visible.length - 1, 0));
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      this.activeIndex = Math.max(this.activeIndex - 1, 0);
      return;
    }
    if (e.key === "Enter" && this.open && visible[this.activeIndex]) {
      e.preventDefault();
      this.pick(visible[this.activeIndex]);
    }
  };

  private onViewportChange = () => {
    if (this.open) this.positionList();
  };

  private ensureList() {
    if (this.disabled) return;
    if (!document.getElementById(AUTO_COMPLETE_LIST_STYLE_ID)) {
      const styleEl = document.createElement("style");
      styleEl.id = AUTO_COMPLETE_LIST_STYLE_ID;
      styleEl.textContent = autoCompleteListCssText;
      document.head.appendChild(styleEl);
    }
    if (!this.list) {
      this.list = document.createElement("div");
      this.list.className = "gk-auto-complete-list";
      this.list.setAttribute("role", "listbox");
      this.list.setAttribute("part", "list");
      document.body.appendChild(this.list);
    }
    this.renderList();
    this.positionList();
    this.bindListeners();
  }

  private teardownList() {
    this.unbindListeners();
    if (this.list) {
      this.list.remove();
      this.list = null;
    }
    if (!document.querySelector(".gk-auto-complete-list")) {
      document.getElementById(AUTO_COMPLETE_LIST_STYLE_ID)?.remove();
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

  private positionList() {
    if (!this.list) return;
    const base = this.shadowRoot?.querySelector(
      "[part='base']",
    ) as HTMLElement | null;
    const trigger = (base ?? this).getBoundingClientRect();
    const width = Math.max(trigger.width || 0, 160);
    this.list.style.width = `${width}px`;
    const panelRect = this.list.getBoundingClientRect();
    const { top, left } = computeFixedPanelPosition({
      trigger,
      panelWidth: width,
      panelHeight: panelRect.height || this.list.offsetHeight || 40,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    });
    this.list.style.top = `${top}px`;
    this.list.style.left = `${left}px`;
  }

  private renderList() {
    if (!this.list) return;
    const visible = this.filteredOptions();
    this.list.replaceChildren();
    if (visible.length === 0) {
      const empty = document.createElement("div");
      empty.setAttribute("role", "status");
      empty.textContent = prefersZh(this) ? "沒有符合的選項" : "No matches";
      this.list.append(empty);
      return;
    }
    visible.forEach((opt, i) => {
      const option = document.createElement("div");
      option.setAttribute("role", "option");
      option.dataset.value = opt.value;
      option.classList.toggle("is-active", i === this.activeIndex);
      option.setAttribute(
        "aria-selected",
        opt.value === this.value ? "true" : "false",
      );
      option.textContent = opt.label;
      option.addEventListener("mousedown", (e) => e.preventDefault());
      option.addEventListener("click", () => this.pick(opt));
      this.list!.append(option);
    });
  }

  render() {
    return html`
      <div part="base">
        <input
          type="text"
          part="input"
          .value=${this.query}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          autocomplete="off"
          role="combobox"
          aria-expanded=${this.open ? "true" : "false"}
          aria-autocomplete="list"
          @input=${this.onNativeInput}
          @focus=${this.onFocus}
          @keydown=${this.onInputKeydown}
        />
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-auto-complete": GkAutoComplete;
  }
}
