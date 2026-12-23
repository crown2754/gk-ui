import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";
import type { PropertyValues } from "lit";
import { menuItemStyles } from "./gk-menu-item.styles.js";
import type { GkMenu, GkMenuMode, GkMenuSize } from "./gk-menu.js";

@customElement("gk-menu-item")
export class GkMenuItem extends LitElement {
  static styles = menuItemStyles;

  /** Identifier compared with the parent `gk-menu` `value`. */
  @property()
  value = "";

  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** When set, the item renders an `<a>` instead of a `<button>`. */
  @property()
  href?: string;

  /** Set by the parent `gk-menu` when `value` matches. */
  @property({ type: Boolean, reflect: true })
  active = false;

  /** Set by the parent `gk-menu`. */
  @property({ reflect: true })
  mode: GkMenuMode = "vertical";

  /** Set by the parent `gk-menu`. */
  @property({ reflect: true })
  size: GkMenuSize = "md";

  /** Nesting depth (number of ancestor submenus). Set by the parent `gk-menu`. */
  @property({ type: Number, reflect: true })
  level = 0;

  /** Roving tabindex flag, managed by the parent `gk-menu`. */
  @property({ type: Boolean, attribute: false })
  tabbable = false;

  /** The focusable `<button>` / `<a>` inside the shadow root. */
  get control(): HTMLElement | null {
    return this.renderRoot?.querySelector<HTMLElement>(".control") ?? null;
  }

  focus(options?: FocusOptions) {
    const control = this.control;
    if (control) control.focus(options);
    else super.focus(options);
  }

  private get menu(): GkMenu | null {
    return this.closest("gk-menu") as GkMenu | null;
  }

  connectedCallback() {
    super.connectedCallback();
    this.menu?.requestSync?.();
  }

  protected willUpdate(changed: PropertyValues) {
    if (changed.has("level")) {
      this.style.setProperty("--_level", String(this.level));
    }
  }

  protected updated(changed: PropertyValues) {
    if (changed.has("disabled") && changed.get("disabled") !== undefined) {
      this.menu?.requestSync?.();
    }
  }

  private onClick = (event: MouseEvent) => {
    if (this.disabled) {
      event.preventDefault();
      return;
    }
    this.menu?.selectItem?.(this);
  };

  private onKeyDown = (event: KeyboardEvent) => {
    // Native anchors only activate on Enter; make Space behave like a button.
    if (this.href && !this.disabled && event.key === " ") {
      event.preventDefault();
      this.control?.click();
    }
  };

  private hasIconSlot(): boolean {
    return Array.from(this.children).some((child) => child.getAttribute("slot") === "icon");
  }

  private onIconSlotChange = () => {
    this.requestUpdate();
  };

  render() {
    const tabindex = this.tabbable && !this.disabled ? 0 : -1;
    const current = this.active ? "page" : undefined;
    const inner = html`
      <span class="icon ${this.hasIconSlot() ? "has-icon" : ""}" part="icon">
        <slot name="icon" @slotchange=${this.onIconSlotChange}></slot>
      </span>
      <span class="label" part="label"><slot></slot></span>
    `;

    if (this.href !== undefined && this.href !== null && this.href !== "") {
      return html`<a
        class="control"
        part="control"
        role="menuitem"
        href=${ifDefined(this.disabled ? undefined : this.href)}
        aria-current=${ifDefined(current)}
        aria-disabled=${ifDefined(this.disabled ? "true" : undefined)}
        tabindex=${tabindex}
        @click=${this.onClick}
        @keydown=${this.onKeyDown}
        >${inner}</a
      >`;
    }

    return html`<button
      class="control"
      part="control"
      type="button"
      role="menuitem"
      aria-current=${ifDefined(current)}
      tabindex=${tabindex}
      ?disabled=${this.disabled}
      @click=${this.onClick}
    >
      ${inner}
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-menu-item": GkMenuItem;
  }
}
