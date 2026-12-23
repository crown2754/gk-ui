import { LitElement, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { spaceStyles } from "./gk-space.styles.js";

export type GkSpaceDirection = "horizontal" | "vertical";
export type GkSpaceSizeName = "sm" | "md" | "lg";
export type GkSpaceSize = GkSpaceSizeName | number | (string & {});
export type GkSpaceAlign = "start" | "center" | "end" | "baseline" | "stretch";

export const GK_SPACE_SIZES: Record<GkSpaceSizeName, number> = {
  sm: 8,
  md: 12,
  lg: 16,
};

/**
 * Resolve a `size` value to a pixel gap. Named sizes map to 8/12/16, numbers
 * and numeric strings are used as px (negative values clamp to 0). Anything
 * unrecognised falls back to `md`.
 */
export function resolveSpaceGap(size: unknown): number {
  if (typeof size === "string") {
    const key = size.trim() as GkSpaceSizeName;
    if (key in GK_SPACE_SIZES) return GK_SPACE_SIZES[key];
  }
  const numeric = parseSpaceNumber(size);
  return numeric == null ? GK_SPACE_SIZES.md : Math.max(0, numeric);
}

function parseSpaceNumber(value: unknown): number | undefined {
  if (typeof value === "number") return Number.isFinite(value) ? value : undefined;
  if (typeof value === "string" && value.trim() !== "") {
    const n = Number(value);
    return Number.isFinite(n) ? n : undefined;
  }
  return undefined;
}

@customElement("gk-space")
export class GkSpace extends LitElement {
  static styles = spaceStyles;

  @property({ reflect: true })
  direction: GkSpaceDirection = "horizontal";

  /** `sm` / `md` / `lg` (8 / 12 / 16px) or a number / numeric string in px. */
  @property({ reflect: true })
  size: GkSpaceSize = "md";

  /** Cross-axis alignment. Default: center (horizontal) / stretch (vertical). */
  @property({ reflect: true })
  align?: GkSpaceAlign;

  @property({ type: Boolean, reflect: true })
  wrap = false;

  @property({ type: Boolean, reflect: true })
  fill = false;

  @property({ type: Boolean, reflect: true })
  divider = false;

  /** Gap in px currently applied. */
  get gap(): number {
    return resolveSpaceGap(this.size);
  }

  private get customGap(): number | undefined {
    if (typeof this.size === "string" && this.size.trim() in GK_SPACE_SIZES) {
      return undefined;
    }
    return parseSpaceNumber(this.size) == null ? undefined : this.gap;
  }

  render() {
    const custom = this.customGap;
    return html`<div
      part="base"
      style=${custom == null ? nothing : `--_gap:${custom}px`}
    >
      <slot></slot>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-space": GkSpace;
  }
}
