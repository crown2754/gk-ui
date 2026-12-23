import { LitElement, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { prefersZh } from "../internal/field.js";
import {
  addMonths,
  buildMonthGrid,
  isValidIsoDate,
  parseIsoDate,
  todayIso,
} from "../date-picker/date-utils.js";
import { calendarStyles } from "./gk-calendar.styles.js";

export type GkCalendarLocale = "en" | "zh-TW";

const WEEKDAYS: Record<GkCalendarLocale, string[]> = {
  en: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  "zh-TW": ["日", "一", "二", "三", "四", "五", "六"],
};

const MONTH_NAMES: Record<GkCalendarLocale, string[]> = {
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  "zh-TW": [
    "1月",
    "2月",
    "3月",
    "4月",
    "5月",
    "6月",
    "7月",
    "8月",
    "9月",
    "10月",
    "11月",
    "12月",
  ],
};

@customElement("gk-calendar")
export class GkCalendar extends LitElement {
  static styles = calendarStyles;

  @property()
  value = "";

  @property({ reflect: true })
  locale: GkCalendarLocale | "" = "";

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @state()
  private viewYear = new Date().getFullYear();

  @state()
  private viewMonth = new Date().getMonth();

  private lastValid = "";

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has("value")) {
      this.coerceValue();
      this.syncViewFromValue();
    }
  }

  private resolvedLocale(): GkCalendarLocale {
    if (this.locale === "zh-TW" || this.locale === "en") return this.locale;
    return prefersZh(this) ? "zh-TW" : "en";
  }

  private coerceValue() {
    if (this.value === "") {
      this.lastValid = "";
      return;
    }
    if (isValidIsoDate(this.value)) {
      this.lastValid = this.value;
      return;
    }
    this.value = this.lastValid;
  }

  private syncViewFromValue() {
    const date = parseIsoDate(this.value) ?? new Date();
    this.viewYear = date.getFullYear();
    this.viewMonth = date.getMonth();
  }

  private shiftMonth(delta: number) {
    if (this.disabled) return;
    const next = addMonths(new Date(this.viewYear, this.viewMonth, 1, 12), delta);
    this.viewYear = next.getFullYear();
    this.viewMonth = next.getMonth();
  }

  private pickDay(iso: string) {
    if (this.disabled) return;
    this.value = iso;
    this.lastValid = iso;
    this.dispatchEvent(
      new CustomEvent("input", {
        detail: { value: iso },
        bubbles: true,
        composed: true,
      }),
    );
    this.dispatchEvent(
      new CustomEvent("change", {
        detail: { value: iso },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private monthLabel() {
    const locale = this.resolvedLocale();
    const month = MONTH_NAMES[locale][this.viewMonth];
    return locale === "zh-TW"
      ? `${this.viewYear}年${month}`
      : `${month} ${this.viewYear}`;
  }

  render() {
    const locale = this.resolvedLocale();
    const today = todayIso();
    const cells = buildMonthGrid(this.viewYear, this.viewMonth);
    return html`
      <div part="base">
        <div part="nav">
          <button
            type="button"
            part="prev"
            ?disabled=${this.disabled}
            aria-label=${locale === "zh-TW" ? "上個月" : "Previous month"}
            @click=${() => this.shiftMonth(-1)}
          >
            ‹
          </button>
          <div part="title">${this.monthLabel()}</div>
          <button
            type="button"
            part="next"
            ?disabled=${this.disabled}
            aria-label=${locale === "zh-TW" ? "下個月" : "Next month"}
            @click=${() => this.shiftMonth(1)}
          >
            ›
          </button>
        </div>
        <div part="weekdays">
          ${WEEKDAYS[locale].map((d) => html`<span>${d}</span>`)}
        </div>
        <div part="days">
          ${cells.map(
            (cell) => html`<button
              type="button"
              part="day"
              data-iso=${cell.iso}
              class=${[
                cell.inMonth ? "" : "is-outside",
                cell.iso === today ? "is-today" : "",
                cell.iso === this.value ? "is-selected" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              ?disabled=${this.disabled}
              @click=${() => this.pickDay(cell.iso)}
            >
              ${cell.day}
            </button>`,
          )}
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-calendar": GkCalendar;
  }
}
