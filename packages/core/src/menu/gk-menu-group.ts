import { LitElement, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";
import type { PropertyValues } from "lit";
import { menuGroupStyles } from "./gk-menu-group.styles.js";
import type { GkMenuMode, GkMenuSize } from "./gk-menu.js";

let idCounter = 0;

@customElement("gk-menu-group")
export class GkMenuGroup extends LitElement {
  static styles = menuGroupStyles;

  /** Heading text shown above the group's items. */
  @property()
  label = "";

  /** Set by the parent `gk-menu`. */
  @property({ reflect: true })
  mode: GkMenuMode = "vertical";

  /** Set by the parent `gk-menu`. */
  @property({ reflect: true })
  size: GkMenuSize = "md";

  /** Nesting depth (number of ancestor submenus). Set by the parent `gk-menu`. */
  @property({ type: Number, reflect: true })
  level = 0;

  private readonly headingId = `gk-menu-group-${++idCounter}-heading`;

  connectedCallback() {
    super.connectedCallback();
    (this.closest("gk-menu") as { requestSync?: () => void } | null)?.requestSync?.();
  }

  protected willUpdate(changed: PropertyValues) {
    if (changed.has("level")) {
      this.style.setProperty("--_level", String(this.level));
    }
  }

  render() {
    return html`
      <div
        class="group"
        part="group"
        role="group"
        aria-labelledby=${ifDefined(this.label ? this.headingId : undefined)}
      >
        ${this.label
          ? html`<div class="heading" part="heading" id=${this.headingId}>${this.label}</div>`
          : nothing}
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-menu-group": GkMenuGroup;
  }
}
