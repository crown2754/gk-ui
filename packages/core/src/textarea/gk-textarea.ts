import { LitElement, html, nothing, svg, type PropertyValues } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { textareaStyles } from "./gk-textarea.styles.js";

export type GkTextareaSize = "sm" | "md" | "lg";
export type GkTextareaStatus = "success" | "warning" | "error" | "";
export type GkTextareaResize = "none" | "vertical" | "horizontal" | "both";

@customElement("gk-textarea")
export class GkTextarea extends LitElement {
  static styles = textareaStyles;

  @property()
  value = "";

  @property()
  placeholder = "";

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  readonly = false;

  @property({ reflect: true })
  size: GkTextareaSize = "md";

  @property({ reflect: true })
  status: GkTextareaStatus = "";

  @property({ type: Number })
  rows = 3;

  @property({ reflect: true })
  name = "";

  /** Maximum character count; no limit when unset. */
  @property({ type: Number })
  maxlength?: number;

  @property({ type: Boolean, attribute: "show-count" })
  showCount = false;

  @property({ type: Boolean, reflect: true })
  clearable = false;

  @property({ type: Boolean, reflect: true })
  autosize = false;

  @property({ type: Number, attribute: "min-rows" })
  minRows = 2;

  @property({ type: Number, attribute: "max-rows" })
  maxRows?: number;

  @property({ reflect: true })
  resize: GkTextareaResize = "vertical";

  @query("textarea")
  private textareaEl?: HTMLTextAreaElement;

  private emit(name: "input" | "change") {
    this.dispatchEvent(
      new CustomEvent(name, {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private onNativeInput = (e: Event) => {
    // Stop the native composed InputEvent so light-DOM listeners (e.g. Vue @input)
    // only see our CustomEvent with detail.value — otherwise e.detail is 0 and
    // controlled bindings reset the field.
    e.stopPropagation();
    const t = e.target as HTMLTextAreaElement;
    this.value = t.value;
    this.emit("input");
  };

  private onNativeChange = (e: Event) => {
    e.stopPropagation();
    this.emit("change");
  };

  private onClear = () => {
    if (this.disabled || this.readonly) return;
    this.value = "";
    this.emit("input");
    this.emit("change");
    this.updateComplete.then(() => this.textareaEl?.focus());
  };

  private get showClearButton() {
    return (
      this.clearable &&
      !this.disabled &&
      !this.readonly &&
      this.value.length > 0
    );
  }

  /**
   * Frameworks (e.g. Vue) may set `maxlength` as a string property, so coerce
   * instead of requiring `typeof === "number"`.
   */
  private get maxLen(): number | undefined {
    const raw = this.maxlength as unknown;
    if (raw === undefined || raw === null || raw === "") return undefined;
    const n = Number(raw);
    return Number.isFinite(n) && n >= 0 ? n : undefined;
  }

  private get hasMaxlength() {
    return this.maxLen !== undefined;
  }

  protected updated(changed: PropertyValues<this>) {
    if (
      this.autosize &&
      (changed.has("value") ||
        changed.has("rows") ||
        changed.has("minRows") ||
        changed.has("maxRows") ||
        changed.has("autosize") ||
        changed.has("size"))
    ) {
      this.adjustHeight();
    } else if (changed.has("autosize") && !this.autosize) {
      this.textareaEl?.style.removeProperty("height");
      this.textareaEl?.style.removeProperty("overflow-y");
    }
  }

  /** Recompute the textarea height from its content (autosize only). */
  adjustHeight() {
    const ta = this.textareaEl;
    if (!ta || !this.autosize) return;

    const cs = getComputedStyle(ta);
    const fontSize = parseFloat(cs.fontSize) || 14;
    let lineHeight = parseFloat(cs.lineHeight);
    if (!Number.isFinite(lineHeight)) lineHeight = fontSize * 1.4;
    const padding =
      (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    const border =
      (parseFloat(cs.borderTopWidth) || 0) +
      (parseFloat(cs.borderBottomWidth) || 0);

    const minRows = Math.max(1, this.minRows || 1);
    const maxRows =
      this.maxRows !== undefined && this.maxRows !== null
        ? Math.max(minRows, this.maxRows)
        : Infinity;

    const minHeight = lineHeight * minRows + padding + border;
    const maxHeight = Number.isFinite(maxRows)
      ? lineHeight * maxRows + padding + border
      : Infinity;

    ta.style.height = "auto";
    const content = ta.scrollHeight + border;
    const height = Math.min(Math.max(content, minHeight), maxHeight);
    ta.style.height = `${height}px`;
    ta.style.overflowY = content > maxHeight ? "auto" : "hidden";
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

  render() {
    const hostLabel = this.getAttribute("aria-label");
    const length = this.value.length;
    const countText = this.hasMaxlength
      ? `${length} / ${this.maxLen}`
      : `${length}`;
    const over = this.hasMaxlength && length > (this.maxLen as number);

    return html`
      <div part="base" ?data-has-clear=${this.showClearButton}>
        <textarea
          part="textarea"
          .value=${this.value}
          placeholder=${this.placeholder}
          .rows=${this.autosize ? 1 : this.rows}
          name=${this.name || nothing}
          maxlength=${this.hasMaxlength ? String(this.maxLen) : nothing}
          aria-label=${hostLabel || nothing}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          @input=${this.onNativeInput}
          @change=${this.onNativeChange}
        ></textarea>
        ${this.showClearButton
          ? html`<button
              type="button"
              part="clear"
              aria-label="Clear"
              @click=${this.onClear}
            >
              ${this.clearIcon()}
            </button>`
          : nothing}
        ${this.showCount
          ? html`<span part="count" ?data-over=${over} aria-hidden="true"
              >${countText}</span
            >`
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-textarea": GkTextarea;
  }
}
