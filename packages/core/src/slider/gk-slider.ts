import { LitElement, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { sliderStyles } from "./gk-slider.styles.js";

export type GkSliderSize = "sm" | "md";

export interface GkSliderMark {
  value: number;
  label?: string;
}

export interface GkSliderSingleDetail {
  value: number;
}

export interface GkSliderRangeDetail {
  low: number;
  high: number;
}

export type GkSliderEventDetail = GkSliderSingleDetail | GkSliderRangeDetail;

type Thumb = "single" | "low" | "high";

const PAGE_STEPS = 10;

/** Coerce a framework-supplied value (string / null / undefined) to a number. */
function toNumber(raw: unknown, fallback: number): number {
  if (raw === undefined || raw === null || raw === "") return fallback;
  const n = Number(raw);
  return Number.isFinite(n) ? n : fallback;
}

/** Count decimal places, understanding exponent notation (1e-7). */
function decimals(n: number): number {
  if (!Number.isFinite(n)) return 0;
  const m = /^-?\d*\.?(\d*)(?:e([+-]?\d+))?$/i.exec(String(n));
  if (!m) return 0;
  return Math.max(0, (m[1]?.length ?? 0) - Number(m[2] ?? 0));
}

function roundTo(n: number, p: number): number {
  return Number(n.toFixed(Math.max(0, Math.min(100, p))));
}

/**
 * Clamp `value` to `[min, max]` and snap it to the nearest `min + k * step`
 * without float noise (e.g. 0.1 steps never produce 0.30000000000000004).
 * A non-positive or non-finite `step` only clamps.
 */
export function snapToStep(
  value: number,
  min: number,
  max: number,
  step: number,
): number {
  const lo = toNumber(min, 0);
  const hi = Math.max(lo, toNumber(max, 100));
  const raw = Number(value);
  const v = Math.min(Math.max(Number.isNaN(raw) ? lo : raw, lo), hi);
  const s = Math.abs(Number(step));
  if (!(s > 0) || !Number.isFinite(s)) return v;
  let k = Math.round((v - lo) / s);
  if (lo + k * s > hi) k -= 1;
  const p = Math.max(decimals(s), decimals(lo));
  return Math.min(Math.max(roundTo(lo + k * s, p), lo), hi);
}

const jsonArrayConverter = {
  fromAttribute(value: string | null): unknown[] {
    if (!value) return [];
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },
};

@customElement("gk-slider")
export class GkSlider extends LitElement {
  static styles = sliderStyles;

  /** Single-mode value. Ignored when `range` is set. */
  @property({ type: Number })
  value = 0;

  @property({ type: Number })
  min = 0;

  @property({ type: Number })
  max = 100;

  @property({ type: Number })
  step = 1;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Two-thumb mode using `low` / `high`. */
  @property({ type: Boolean, reflect: true })
  range = false;

  /** Range-mode lower value (clamped into `min`…`max` when rendered). */
  @property({ type: Number })
  low = 0;

  /** Range-mode upper value (clamped into `min`…`max` when rendered). */
  @property({ type: Number })
  high = 100;

  /** Show a value label above a thumb while hovering, focusing or dragging. */
  @property({ type: Boolean, attribute: "show-value" })
  showValue = false;

  @property({ converter: jsonArrayConverter })
  marks: GkSliderMark[] = [];

  @property({ reflect: true })
  size: GkSliderSize = "md";

  @property({ attribute: "low-label" })
  lowLabel = "Minimum";

  @property({ attribute: "high-label" })
  highLabel = "Maximum";

  @state()
  private _dragging: Thumb | null = null;

  /** Distance (px) between the pointer and the grabbed thumb's centre. */
  private _grabOffset = 0;
  /** Snapshot of the value(s) when the current pointer interaction began. */
  private _baseline = "";

  // ---- numeric prop coercion (Vue/attributes deliver strings) -------------

  private get _min(): number {
    return toNumber(this.min, 0);
  }

  private get _max(): number {
    return Math.max(this._min, toNumber(this.max, 100));
  }

  private get _step(): number {
    const s = Math.abs(toNumber(this.step, 1));
    return s > 0 ? s : 1;
  }

  private snap(n: number): number {
    return snapToStep(n, this._min, this._max, this._step);
  }

  private get _value(): number {
    return this.snap(toNumber(this.value, this._min));
  }

  private get _high(): number {
    return this.snap(toNumber(this.high, this._max));
  }

  private get _low(): number {
    return Math.min(this.snap(toNumber(this.low, this._min)), this._high);
  }

  private get _marks(): GkSliderMark[] {
    const raw = Array.isArray(this.marks) ? this.marks : [];
    const out: GkSliderMark[] = [];
    for (const m of raw) {
      if (!m || typeof m !== "object") continue;
      const value = Number((m as GkSliderMark).value);
      if (!Number.isFinite(value) || value < this._min || value > this._max) {
        continue;
      }
      const label = (m as GkSliderMark).label;
      out.push({
        value,
        ...(label !== undefined && label !== null && label !== ""
          ? { label: String(label) }
          : {}),
      });
    }
    return out;
  }

  private get interactive() {
    return !this.disabled;
  }

  private pct(v: number): number {
    const span = this._max - this._min;
    if (!(span > 0)) return 0;
    return Math.min(100, Math.max(0, ((v - this._min) / span) * 100));
  }

  private thumbValue(thumb: Thumb): number {
    return thumb === "single" ? this._value : thumb === "low" ? this._low : this._high;
  }

  private snapshot(): string {
    return this.range ? `${this._low}|${this._high}` : String(this._value);
  }

  private detail(): GkSliderEventDetail {
    return this.range
      ? { low: this._low, high: this._high }
      : { value: this._value };
  }

  private emit(name: "input" | "change") {
    this.dispatchEvent(
      new CustomEvent<GkSliderEventDetail>(name, {
        detail: this.detail(),
        bubbles: true,
        composed: true,
      }),
    );
  }

  /** Move a thumb, keeping `low <= high`; emits `input` when it changed. */
  private setThumb(thumb: Thumb, raw: number): boolean {
    const before = this.snapshot();
    if (thumb === "single") {
      this.value = this.snap(raw);
    } else if (thumb === "low") {
      this.high = this._high;
      this.low = Math.min(this.snap(raw), this._high);
    } else {
      const lo = this._low;
      this.low = lo;
      this.high = Math.max(this.snap(raw), lo);
    }
    if (this.snapshot() === before) return false;
    this.emit("input");
    return true;
  }

  // ---- keyboard ---------------------------------------------------------------

  private onKeydown(thumb: Thumb, e: KeyboardEvent) {
    if (!this.interactive || e.defaultPrevented) return;
    const cur = this.thumbValue(thumb);
    const step = this._step;
    let next: number;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp":
        next = cur + step;
        break;
      case "ArrowLeft":
      case "ArrowDown":
        next = cur - step;
        break;
      case "PageUp":
        next = cur + step * PAGE_STEPS;
        break;
      case "PageDown":
        next = cur - step * PAGE_STEPS;
        break;
      case "Home":
        next = this._min;
        break;
      case "End":
        next = this._max;
        break;
      default:
        return;
    }
    e.preventDefault();
    if (this.setThumb(thumb, next)) this.emit("change");
  }

  // ---- pointer ----------------------------------------------------------------

  private get trackEl(): HTMLElement | null {
    return this.shadowRoot?.querySelector<HTMLElement>('[part="track"]') ?? null;
  }

  /** Raw (unsnapped) value under a viewport x coordinate. */
  private valueAt(clientX: number): number {
    const rect = this.trackEl?.getBoundingClientRect();
    if (!rect || !(rect.width > 0)) return this._min;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    return this._min + ratio * (this._max - this._min);
  }

  private nearestThumb(v: number): Thumb {
    const lo = this._low;
    const hi = this._high;
    const dl = Math.abs(v - lo);
    const dh = Math.abs(v - hi);
    if (dl < dh) return "low";
    if (dh < dl) return "high";
    return v < lo ? "low" : "high";
  }

  private onPointerDown = (e: PointerEvent) => {
    if (!this.interactive || (e.button !== undefined && e.button > 0)) return;
    const target = e.target as Element | null;
    const grabbed = target?.closest?.('[role="slider"]') as HTMLElement | null;
    const rect = this.trackEl?.getBoundingClientRect();
    this._baseline = this.snapshot();
    this._grabOffset = 0;

    let thumb: Thumb;
    if (!this.range) {
      thumb = "single";
    } else if (grabbed?.dataset.thumb === "low" || grabbed?.dataset.thumb === "high") {
      thumb = grabbed.dataset.thumb;
    } else {
      thumb = this.nearestThumb(this.valueAt(e.clientX));
    }

    e.preventDefault();
    (e.currentTarget as Element | null)?.setPointerCapture?.(e.pointerId);
    this._dragging = thumb;

    if (grabbed && rect && rect.width > 0) {
      // Grabbing a thumb itself: keep it under the pointer without jumping.
      const centre = rect.left + (this.pct(this.thumbValue(thumb)) / 100) * rect.width;
      this._grabOffset = e.clientX - centre;
    } else {
      this.setThumb(thumb, this.valueAt(e.clientX));
    }
    this.thumbEl(thumb)?.focus?.();
  };

  private onPointerMove = (e: PointerEvent) => {
    if (!this._dragging || !this.interactive) return;
    this.setThumb(this._dragging, this.valueAt(e.clientX - this._grabOffset));
  };

  private onPointerEnd = (e: PointerEvent) => {
    if (!this._dragging) return;
    (e.currentTarget as Element | null)?.releasePointerCapture?.(e.pointerId);
    this._dragging = null;
    this._grabOffset = 0;
    if (this.snapshot() !== this._baseline) this.emit("change");
  };

  private thumbEl(thumb: Thumb): HTMLElement | null {
    return (
      this.shadowRoot?.querySelector<HTMLElement>(
        `[role="slider"][data-thumb="${thumb}"]`,
      ) ?? null
    );
  }

  override focus(options?: FocusOptions) {
    const el = this.shadowRoot?.querySelector<HTMLElement>('[role="slider"]');
    if (el) el.focus(options);
    else super.focus(options);
  }

  protected updated() {
    if (this.disabled && this._dragging) this._dragging = null;
  }

  // ---- rendering --------------------------------------------------------------

  private valueText(v: number): string {
    const mark = this._marks.find((m) => m.value === v && m.label);
    return mark?.label ?? String(v);
  }

  private renderThumb(thumb: Thumb, ariaLabel: string | null) {
    const v = this.thumbValue(thumb);
    const min = thumb === "high" ? this._low : this._min;
    const max = thumb === "low" ? this._high : this._max;
    return html`<div
      part="thumb"
      class=${this._dragging === thumb ? `${thumb} dragging` : thumb}
      role="slider"
      data-thumb=${thumb}
      tabindex=${this.disabled ? "-1" : "0"}
      aria-orientation="horizontal"
      aria-valuemin=${String(min)}
      aria-valuemax=${String(max)}
      aria-valuenow=${String(v)}
      aria-valuetext=${this.valueText(v)}
      aria-disabled=${this.disabled ? "true" : "false"}
      aria-label=${ariaLabel || nothing}
      style=${`left:${this.pct(v)}%`}
      @keydown=${(e: KeyboardEvent) => this.onKeydown(thumb, e)}
    >
      ${this.showValue
        ? html`<span part="value" aria-hidden="true">${v}</span>`
        : nothing}
    </div>`;
  }

  render() {
    const hostLabel = this.getAttribute("aria-label");
    const marks = this._marks;
    const lowPct = this.range ? this.pct(this._low) : 0;
    const highPct = this.pct(this.range ? this._high : this._value);
    const hasLabels = marks.some((m) => m.label);

    return html`
      <div part="base">
        <div
          part="track"
          @pointerdown=${this.onPointerDown}
          @pointermove=${this.onPointerMove}
          @pointerup=${this.onPointerEnd}
          @pointercancel=${this.onPointerEnd}
        >
          <div part="rail"></div>
          <div
            part="fill"
            style=${`left:${lowPct}%;width:${Math.max(0, highPct - lowPct)}%`}
          ></div>
          ${marks.map((m) => {
            const p = this.pct(m.value);
            return html`<span
              part="tick"
              class=${p >= lowPct && p <= highPct ? "active" : ""}
              style=${`left:${p}%`}
            ></span>`;
          })}
          ${this.range
            ? [
                this.renderThumb("low", this.lowLabel),
                this.renderThumb("high", this.highLabel),
              ]
            : this.renderThumb("single", hostLabel)}
        </div>
        ${hasLabels
          ? html`<div part="marks">
              ${marks.map((m) =>
                m.label
                  ? html`<span
                      part="mark-label"
                      style=${`left:${this.pct(m.value)}%`}
                      >${m.label}</span
                    >`
                  : nothing,
              )}
            </div>`
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-slider": GkSlider;
  }
}
