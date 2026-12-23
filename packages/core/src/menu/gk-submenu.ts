import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";
import type { PropertyValues } from "lit";
import { submenuStyles } from "./gk-submenu.styles.js";
import type { GkMenu, GkMenuMode, GkMenuSize } from "./gk-menu.js";

export interface GkSubmenuOpenChangeDetail {
  open: boolean;
}

export type GkSubmenuOpenChangeEvent = CustomEvent<GkSubmenuOpenChangeDetail>;

let idCounter = 0;

@customElement("gk-submenu")
export class GkSubmenu extends LitElement {
  static styles = submenuStyles;

  /** Trigger text. The `label` slot overrides it. */
  @property()
  label = "";

  /** Expanded state: inline in vertical mode, a popup panel in horizontal mode. */
  @property({ type: Boolean, reflect: true })
  open = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Set by the parent `gk-menu` when a descendant item is active. */
  @property({ type: Boolean, reflect: true, attribute: "active-path" })
  activePath = false;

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

  private readonly uid = ++idCounter;
  private readonly triggerId = `gk-submenu-${this.uid}-trigger`;
  private readonly panelId = `gk-submenu-${this.uid}-panel`;

  /** The trigger `<button>` inside the shadow root. */
  get control(): HTMLButtonElement | null {
    return this.renderRoot?.querySelector<HTMLButtonElement>(".control") ?? null;
  }

  focus(options?: FocusOptions) {
    const control = this.control;
    if (control) control.focus(options);
    else super.focus(options);
  }

  private get menu(): GkMenu | null {
    return this.closest("gk-menu") as GkMenu | null;
  }

  /** Open or close the submenu and notify with `open-change`. */
  setOpen(open: boolean) {
    if (open && this.disabled) return;
    if (open === this.open) return;
    this.open = open;
    this.dispatchEvent(
      new CustomEvent<GkSubmenuOpenChangeDetail>("open-change", {
        detail: { open },
        bubbles: true,
        composed: true,
      }),
    );
  }

  connectedCallback() {
    super.connectedCallback();
    this.menu?.requestSync?.();
  }

  disconnectedCallback() {
    document.removeEventListener("click", this.onDocumentClick);
    super.disconnectedCallback();
  }

  protected willUpdate(changed: PropertyValues) {
    if (changed.has("level")) {
      this.style.setProperty("--_level", String(this.level));
    }
  }

  protected updated(changed: PropertyValues) {
    if (changed.has("open") || changed.has("mode")) {
      document.removeEventListener("click", this.onDocumentClick);
      if (this.open && this.mode === "horizontal") {
        document.addEventListener("click", this.onDocumentClick);
      }
    }
    if (changed.has("open") && changed.get("open") !== undefined) {
      if (this.open) this.menu?.collapseSiblings?.(this);
      this.menu?.requestSync?.();
    }
    if (changed.has("disabled") && changed.get("disabled") !== undefined) {
      this.menu?.requestSync?.();
    }
  }

  private onDocumentClick = (event: Event) => {
    if (!event.composedPath().includes(this)) this.setOpen(false);
  };

  private onTriggerClick = () => {
    if (this.disabled) return;
    this.setOpen(!this.open);
  };

  private hasIconSlot(): boolean {
    return Array.from(this.children).some((child) => child.getAttribute("slot") === "icon");
  }

  private onIconSlotChange = () => {
    this.requestUpdate();
  };

  render() {
    const horizontal = this.mode === "horizontal";
    const open = this.open;
    return html`
      <div class="base">
        <button
          class="control"
          part="trigger"
          type="button"
          role="menuitem"
          id=${this.triggerId}
          aria-haspopup="true"
          aria-expanded=${open ? "true" : "false"}
          aria-controls=${this.panelId}
          tabindex=${this.tabbable && !this.disabled ? 0 : -1}
          ?disabled=${this.disabled}
          @click=${this.onTriggerClick}
        >
          <span class="icon ${this.hasIconSlot() ? "has-icon" : ""}" part="icon">
            <slot name="icon" @slotchange=${this.onIconSlotChange}></slot>
          </span>
          <span class="label" part="label"><slot name="label">${this.label}</slot></span>
          <svg
            class="chevron"
            part="chevron"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M9 6l6 6-6 6"></path>
          </svg>
        </button>
        <div class="panel ${open ? "open" : ""}" ?inert=${!open}>
          <div class="clip">
            <div
              part="panel"
              id=${this.panelId}
              role=${horizontal ? "menu" : "group"}
              aria-orientation=${ifDefined(horizontal ? "vertical" : undefined)}
              aria-labelledby=${this.triggerId}
            >
              <slot></slot>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-submenu": GkSubmenu;
  }
}
