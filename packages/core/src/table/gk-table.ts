import { LitElement, html, nothing, svg } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { repeat } from "lit/directives/repeat.js";
import "../checkbox/gk-checkbox.js";
import "../empty/gk-empty.js";
import "../skeleton/gk-skeleton.js";
import { computeTooltipPosition } from "../internal/float-position.js";
import { tableStyles } from "./gk-table.styles.js";

export type GkTableSize = "sm" | "md" | "lg";
export type GkTableAlign = "left" | "center" | "right";
export type GkTableSortOrder = "ascend" | "descend";

export type GkTableRow = Record<string, unknown>;

export interface GkTableColumn {
  /** Property path on the row, e.g. "name" or "owner.name". */
  key: string;
  title?: string;
  width?: number | string;
  minWidth?: number | string;
  align?: GkTableAlign;
  /** Shows a sort button in the header. Sorting itself is up to you. */
  sortable?: boolean;
  /** Pins the column to an edge while the table scrolls horizontally. Give it a width. */
  fixed?: "left" | "right";
  /** Adds a drag handle on the header edge to change the column width. */
  resizable?: boolean;
  /** Custom cell content. Return a string, Lit template, or DOM node. */
  render?: (row: GkTableRow, index: number) => unknown;
  /** Options shown in the header filter panel. Filtering the data is up to you. */
  filters?: GkTableFilterOption[];
  /** When false, the filter panel allows only one value. Default true. */
  filterMultiple?: boolean;
  /** Built-in summary for this column when the table shows a summary row. */
  summary?: GkTableSummaryKind;
}

export interface GkTableFilterOption {
  text: string;
  value: unknown;
}

export type GkTableSummaryKind = "sum" | "count";

export type GkTableFilters = Record<string, unknown[]>;

export interface GkTableFilterChangeDetail {
  key: string;
  values: unknown[];
  /** Active filters for every column after this change. */
  filters: GkTableFilters;
}

export interface GkTableSortChangeDetail {
  key: string | null;
  order: GkTableSortOrder | null;
}

export interface GkTableSelectionChangeDetail {
  /** All selected keys, including keys of rows that are not in the current `data`. */
  selectedKeys: unknown[];
  /** Selected rows that are present in the current `data`. */
  selectedRows: GkTableRow[];
}

export interface GkTableExpandChangeDetail {
  /** All expanded keys. */
  expandedKeys: unknown[];
  /** The row that was just toggled. */
  row: GkTableRow;
  index: number;
  key: unknown;
  expanded: boolean;
}

export interface GkTableColumnResizeDetail {
  key: string;
  width: number;
}

export interface GkTableRowClickDetail {
  row: GkTableRow;
  index: number;
  key: unknown;
}

/** Resolve "a.b.c" against a row. */
export function getCellValue(row: GkTableRow, key: string): unknown {
  if (row == null) return undefined;
  if (key in row) return row[key];
  let cur: unknown = row;
  for (const part of key.split(".")) {
    if (cur == null || typeof cur !== "object") return undefined;
    cur = (cur as Record<string, unknown>)[part];
  }
  return cur;
}

/** Next order when a sortable header is activated: none -> ascend -> descend -> none. */
export function nextSortOrder(current: GkTableSortOrder | "" | null | undefined): GkTableSortOrder | null {
  if (current === "ascend") return "descend";
  if (current === "descend") return null;
  return "ascend";
}

function toCssSize(v: number | string | undefined): string | undefined {
  if (v === undefined || v === null || v === "") return undefined;
  return typeof v === "number" || /^\d+(\.\d+)?$/.test(String(v)) ? `${v}px` : String(v);
}

const jsonObjectConverter = {
  fromAttribute(value: string | null): GkTableFilters {
    if (!value) return {};
    try {
      const parsed = JSON.parse(value);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  },
};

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

const INTERACTIVE_SELECTOR = [
  "a[href]",
  "button",
  "input",
  "select",
  "textarea",
  "label",
  "summary",
  "[role='button']",
  "[role='checkbox']",
  "[role='switch']",
  "[role='menuitem']",
  "[contenteditable='true']",
  "[data-no-row-click]",
  "gk-button",
  "gk-checkbox",
  "gk-radio",
  "gk-switch",
  "gk-input",
  "gk-input-number",
  "gk-textarea",
  "gk-select",
  "gk-date-picker",
  "gk-dropdown",
  "gk-popconfirm",
].join(",");

const EXPAND_ICON = svg`
  <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true" focusable="false">
    <path d="M3 1.5 7 5 3 8.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
  </svg>
`;

const SORT_ICON = svg`
  <svg viewBox="0 0 10 14" width="10" height="14" aria-hidden="true" focusable="false">
    <path class="up" d="M5 1 9 6H1z"></path>
    <path class="down" d="M5 13 1 8h8z"></path>
  </svg>
`;

const FILTER_ICON = svg`
  <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false">
    <path d="M1.2 2h9.6L7.2 6.2v3.3L4.8 10.6V6.2z" fill="currentColor"></path>
  </svg>
`;

const FILTER_PANEL_STYLE_ID = "gk-table-filter-styles";

const FILTER_PANEL_CSS = `
.gk-table-filter-panel {
  position: fixed;
  z-index: 2100;
  box-sizing: border-box;
  min-width: 10rem;
  max-width: 16rem;
  padding: 8px;
  border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
  border-radius: var(--gk-radius-md, 0.5rem);
  background: var(--gk-color-surface, #fff);
  color: var(--gk-color-on-surface, rgb(31, 34, 37));
  box-shadow: var(--gk-shadow-md, 0 4px 12px rgb(28 25 23 / 0.12));
  font: 14px/1.4 var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
}
.gk-table-filter-panel .gk-table-filter-options {
  display: grid;
  gap: 6px;
  max-height: 14rem;
  overflow: auto;
  padding: 4px 2px 8px;
}
.gk-table-filter-panel .gk-table-filter-option {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 4px 6px;
  border: 0;
  border-radius: var(--gk-radius-sm, 0.375rem);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.gk-table-filter-panel .gk-table-filter-option[aria-checked="true"] {
  background: color-mix(in srgb, var(--gk-color-brand, rgb(242, 206, 94)) 22%, transparent);
}
.gk-table-filter-panel .gk-table-filter-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 4px;
  border-top: 1px solid var(--gk-color-divider, rgb(239, 239, 245));
}
.gk-table-filter-panel .gk-table-filter-actions button {
  margin: 0;
  padding: 4px 10px;
  border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
  border-radius: var(--gk-radius-sm, 0.375rem);
  background: var(--gk-color-surface, #fff);
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.gk-table-filter-panel .gk-table-filter-actions button[data-action="confirm"] {
  border-color: transparent;
  background: var(--gk-color-brand, rgb(242, 206, 94));
  color: var(--gk-color-brand-on, rgb(31, 34, 37));
}
`;

@customElement("gk-table")
export class GkTable extends LitElement {
  static styles = tableStyles;

  @property({ converter: jsonArrayConverter })
  columns: GkTableColumn[] = [];

  @property({ converter: jsonArrayConverter })
  data: GkTableRow[] = [];

  /** Row property used as the unique key. Falls back to the row index. */
  @property({ attribute: "row-key" })
  rowKey = "id";

  @property({ reflect: true })
  size: GkTableSize = "md";

  @property({ type: Boolean, reflect: true })
  stripe = false;

  @property({ type: Boolean, reflect: true })
  bordered = false;

  /** Enables vertical scrolling with a sticky header, e.g. "320px". */
  @property({ attribute: "max-height" })
  maxHeight = "";

  @property({ type: Boolean, reflect: true })
  loading = false;

  @property({ attribute: "loading-rows", type: Number })
  loadingRows = 5;

  @property({ attribute: "empty-text" })
  emptyText = "No data";

  /** Key of the column currently sorted. */
  @property({ attribute: "sort-key" })
  sortKey = "";

  @property({ attribute: "sort-order" })
  sortOrder: GkTableSortOrder | "" = "";

  /** Adds a checkbox column. */
  @property({ type: Boolean, reflect: true })
  selectable = false;

  @property({ attribute: "selected-keys", converter: jsonArrayConverter })
  selectedKeys: unknown[] = [];

  /** Rows for which this returns false get a disabled checkbox and are skipped by select-all. */
  @property({ attribute: false })
  isRowSelectable?: (row: GkTableRow, index: number) => boolean;

  @property({ attribute: "select-all-label" })
  selectAllLabel = "Select all";

  @property({ attribute: "select-row-label" })
  selectRowLabel = "Select row";

  /** Adds a toggle column that reveals extra content under each row. */
  @property({ type: Boolean, reflect: true })
  expandable = false;

  @property({ attribute: "expanded-keys", converter: jsonArrayConverter })
  expandedKeys: unknown[] = [];

  @property({ attribute: "expand-label" })
  expandLabel = "Toggle row details";

  /** Renders the expanded content for a row (JS alternative to the `expand-<rowKey>` slot). */
  @property({ attribute: false })
  expandRender?: (row: GkTableRow, index: number) => unknown;

  /** Minimum table width, e.g. "900px". Makes the table scroll horizontally below that width. */
  @property({ attribute: "scroll-x" })
  scrollX = "";

  @property({ attribute: "resize-label" })
  resizeLabel = "Resize column";

  /** Active filter values by column key. The table does not filter `data`. */
  @property({ converter: jsonObjectConverter })
  filters: GkTableFilters = {};

  @property({ attribute: "filter-label" })
  filterLabel = "Filter";

  @property({ attribute: "filter-confirm-text" })
  filterConfirmText = "OK";

  @property({ attribute: "filter-reset-text" })
  filterResetText = "Reset";

  /** Shows a summary row under the body. */
  @property({ type: Boolean, attribute: "show-summary", reflect: true })
  showSummary = false;

  @property({ attribute: "summary-label" })
  summaryLabel = "Total";

  /** Per-column summary values. A value here wins over the column's `summary` kind. */
  @property({ attribute: false })
  summary?: Record<string, unknown>;

  /** Custom summary cell. Return a string, or empty to fall back to the built-in value. */
  @property({ attribute: false })
  summaryRender?: (column: GkTableColumn, data: GkTableRow[]) => unknown;

  /** Widths (px) set by dragging a resize handle, by column key. */
  @state()
  private columnWidths: Record<string, number> = {};

  @state()
  private fixedOffsets: Record<string, number> = {};

  @state()
  private shadowLeft = false;

  @state()
  private shadowRight = false;

  @state()
  private hasFooter = false;

  private resizeObserver?: ResizeObserver;

  private filterPanel: HTMLElement | null = null;
  private filterKey = "";
  private filterDraft: unknown[] = [];
  private filterTrigger: HTMLElement | null = null;

  /** Highlights the clicked row and keeps it in `currentKey`. */
  @property({ type: Boolean, attribute: "highlight-current", reflect: true })
  highlightCurrent = false;

  @property({ attribute: "current-key" })
  currentKey: unknown = "";

  protected willUpdate() {
    if (this.loading) this.setAttribute("aria-busy", "true");
    else this.removeAttribute("aria-busy");
  }

  protected firstUpdated() {
    if (typeof ResizeObserver === "undefined") return;
    this.resizeObserver = new ResizeObserver(() => this.measureLayout());
    const wrapper = this.shadowRoot?.querySelector('[part="wrapper"]');
    const table = this.shadowRoot?.querySelector("table");
    if (wrapper) this.resizeObserver.observe(wrapper);
    if (table) this.resizeObserver.observe(table);
    const footerSlot = this.shadowRoot?.querySelector('slot[name="footer"]') as HTMLSlotElement | null;
    if (footerSlot) this.onFooterSlotChange({ target: footerSlot } as unknown as Event);
  }

  protected updated() {
    this.measureLayout();
  }

  disconnectedCallback() {
    this.closeFilterPanel(false);
    this.resizeObserver?.disconnect();
    this.resizeObserver = undefined;
    super.disconnectedCallback();
  }

  // ---- fixed columns ----------------------------------------------------------

  private get hasFixedLeft(): boolean {
    return this.cols.some((c) => c.fixed === "left");
  }

  private get hasFixedRight(): boolean {
    return this.cols.some((c) => c.fixed === "right");
  }

  /** Side a cell is pinned to. The expand / selection cells follow the left-fixed columns. */
  private fixedSideOf(id: string, col?: GkTableColumn): "left" | "right" | null {
    if (col) return col.fixed === "left" || col.fixed === "right" ? col.fixed : null;
    if (id === "__expand" || id === "__select") return this.hasFixedLeft ? "left" : null;
    return null;
  }

  private fixedAttrs(id: string, col?: GkTableColumn) {
    const side = this.fixedSideOf(id, col);
    if (!side) return { cls: "", style: "", side: null as null };
    const cols = this.cols;
    const fixedList = cols.map((c) => c.fixed);
    const isLastLeft = side === "left" && !!col && cols.indexOf(col) === fixedList.lastIndexOf("left");
    const isFirstRight = side === "right" && !!col && cols.indexOf(col) === fixedList.indexOf("right");
    const cls = [
      "fixed",
      `fixed-${side}`,
      isLastLeft ? "fixed-left-last" : "",
      isFirstRight ? "fixed-right-first" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const offset = this.fixedOffsets[id] ?? 0;
    return { cls, style: `${side}:${offset}px;`, side };
  }

  /** Measures header cells to pin columns at the right offsets, and updates scroll shadows. */
  private measureLayout() {
    const root = this.shadowRoot;
    if (!root) return;

    const headRow = root.querySelector("thead tr");
    if (headRow) {
      const cells = (Array.from(headRow.children) as HTMLElement[]).filter((c) => c.dataset.fixedSide);
      const next: Record<string, number> = {};
      let left = 0;
      for (const cell of cells) {
        if (cell.dataset.fixedSide !== "left") continue;
        next[cell.dataset.fixedId as string] = left;
        left += cell.offsetWidth;
      }
      let right = 0;
      for (const cell of [...cells].reverse()) {
        if (cell.dataset.fixedSide !== "right") continue;
        next[cell.dataset.fixedId as string] = right;
        right += cell.offsetWidth;
      }
      const prev = this.fixedOffsets;
      const prevKeys = Object.keys(prev);
      const nextKeys = Object.keys(next);
      const same =
        prevKeys.length === nextKeys.length && nextKeys.every((k) => prev[k] === next[k]);
      if (!same) this.fixedOffsets = next;
    }

    this.updateShadows();
  }

  private updateShadows() {
    const wrapper = this.shadowRoot?.querySelector('[part="wrapper"]') as HTMLElement | null;
    if (!wrapper) return;
    const left = this.hasFixedLeft && wrapper.scrollLeft > 0;
    const right =
      this.hasFixedRight && wrapper.scrollLeft + wrapper.clientWidth < wrapper.scrollWidth - 1;
    if (left !== this.shadowLeft) this.shadowLeft = left;
    if (right !== this.shadowRight) this.shadowRight = right;
  }

  private onWrapperScroll = () => {
    this.updateShadows();
  };

  private get cols(): GkTableColumn[] {
    return Array.isArray(this.columns) ? this.columns : [];
  }

  private get rows(): GkTableRow[] {
    return Array.isArray(this.data) ? this.data : [];
  }

  private get skeletonCount(): number {
    const n = Math.floor(Number(this.loadingRows));
    return Number.isFinite(n) && n >= 1 ? n : 5;
  }

  private get columnCount(): number {
    return Math.max(this.cols.length + (this.selectable ? 1 : 0) + (this.expandable ? 1 : 0), 1);
  }

  /** The key as given on the row (number, string, ...), or the index. */
  private rawKeyOf(row: GkTableRow, index: number): unknown {
    const v = row ? getCellValue(row, this.rowKey) : undefined;
    return v === undefined || v === null || v === "" ? index : v;
  }

  /** String form used for comparison, repeat() and per-cell slot names. */
  private keyOf(row: GkTableRow, index: number): string {
    return String(this.rawKeyOf(row, index));
  }

  private get selectedSet(): Set<string> {
    const keys = Array.isArray(this.selectedKeys) ? this.selectedKeys : [];
    return new Set(keys.map((k) => String(k)));
  }

  private alignClass(col: GkTableColumn) {
    return col.align && col.align !== "left" ? `align-${col.align}` : "";
  }

  private canSelect(row: GkTableRow, index: number): boolean {
    return this.isRowSelectable ? Boolean(this.isRowSelectable(row, index)) : true;
  }

  private colStyle(col: GkTableColumn): string {
    const dragged = this.columnWidths[col.key];
    const w = dragged !== undefined ? `${dragged}px` : toCssSize(col.width);
    const min = toCssSize(col.minWidth);
    return `${w ? `width:${w};min-width:${w};` : ""}${min ? `min-width:${min};` : ""}`;
  }

  private cellContent(col: GkTableColumn, row: GkTableRow, index: number): unknown {
    if (col.render) return col.render(row, index);
    const v = getCellValue(row, col.key);
    return v === undefined || v === null ? "" : String(v);
  }

  // ---- events ---------------------------------------------------------------

  private emit<T>(name: string, detail: T) {
    this.dispatchEvent(new CustomEvent<T>(name, { detail, bubbles: true, composed: true }));
  }

  private activeOrderFor(col: GkTableColumn): GkTableSortOrder | null {
    if (!this.sortKey || this.sortKey !== col.key) return null;
    return this.sortOrder === "ascend" || this.sortOrder === "descend" ? this.sortOrder : null;
  }

  private onSortClick(col: GkTableColumn) {
    const order = nextSortOrder(this.activeOrderFor(col));
    this.sortKey = order ? col.key : "";
    this.sortOrder = order ?? "";
    this.emit<GkTableSortChangeDetail>("sort-change", {
      key: order ? col.key : null,
      order,
    });
  }

  private emitSelection(keys: unknown[]) {
    this.selectedKeys = keys;
    const set = new Set(keys.map((k) => String(k)));
    this.emit<GkTableSelectionChangeDetail>("selection-change", {
      selectedKeys: keys,
      selectedRows: this.rows.filter((row, i) => set.has(this.keyOf(row, i))),
    });
  }

  private onToggleRow(row: GkTableRow, index: number, event: Event) {
    event.stopPropagation(); // keep the checkbox's own `change` from leaking out of the table
    const checked = Boolean((event as CustomEvent<{ checked: boolean }>).detail?.checked);
    if (!this.canSelect(row, index)) return;
    const key = this.rawKeyOf(row, index);
    const keyStr = String(key);
    const current = Array.isArray(this.selectedKeys) ? this.selectedKeys : [];
    const without = current.filter((k) => String(k) !== keyStr);
    this.emitSelection(checked ? [...without, key] : without);
  }

  private onToggleAll(event: Event) {
    event.stopPropagation();
    const checked = Boolean((event as CustomEvent<{ checked: boolean }>).detail?.checked);
    const current = Array.isArray(this.selectedKeys) ? this.selectedKeys : [];
    const pageKeys = this.rows
      .map((row, i) => (this.canSelect(row, i) ? this.rawKeyOf(row, i) : undefined))
      .filter((k) => k !== undefined);
    const pageSet = new Set(pageKeys.map((k) => String(k)));
    // Keys that are not in the current data (e.g. other pages), or that belong to rows that
    // cannot be selected, are kept as they are.
    const others = current.filter((k) => !pageSet.has(String(k)));
    this.emitSelection(checked ? [...others, ...pageKeys] : others);
  }

  private onRowClick(row: GkTableRow, index: number, event: MouseEvent) {
    const path = event.composedPath();
    for (const node of path) {
      if (node === event.currentTarget) break;
      if (node instanceof Element && node.matches(INTERACTIVE_SELECTOR)) return;
    }
    this.activateRow(row, index);
  }

  private onRowKeydown(row: GkTableRow, index: number, event: KeyboardEvent) {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      this.activateRow(row, index);
    }
  }

  private activateRow(row: GkTableRow, index: number) {
    const key = this.rawKeyOf(row, index);
    if (this.highlightCurrent) this.currentKey = key;
    this.emit<GkTableRowClickDetail>("row-click", { row, index, key });
  }

  // ---- column resizing -----------------------------------------------------------

  private minWidthOf(col: GkTableColumn): number {
    const m = Number.parseFloat(String(col.minWidth ?? ""));
    return Number.isFinite(m) && m > 0 ? m : 48;
  }

  /** Freezes every column at its rendered width so only the dragged column changes. */
  private freezeWidths() {
    const ths = Array.from(this.shadowRoot?.querySelectorAll("thead th[data-col-key]") ?? []) as HTMLElement[];
    const next = { ...this.columnWidths };
    for (const th of ths) {
      const key = th.dataset.colKey as string;
      if (next[key] === undefined) next[key] = Math.round(th.offsetWidth);
    }
    this.columnWidths = next;
  }

  private setColumnWidth(col: GkTableColumn, width: number) {
    this.columnWidths = { ...this.columnWidths, [col.key]: Math.max(this.minWidthOf(col), Math.round(width)) };
  }

  private emitResize(col: GkTableColumn) {
    this.emit<GkTableColumnResizeDetail>("column-resize", {
      key: col.key,
      width: this.columnWidths[col.key],
    });
  }

  private onResizePointerDown(col: GkTableColumn, event: PointerEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.freezeWidths();
    const handle = event.currentTarget as HTMLElement;
    const startX = event.clientX;
    const startWidth = this.columnWidths[col.key] ?? 0;
    try {
      handle.setPointerCapture?.(event.pointerId);
    } catch {
      /* pointer already gone */
    }
    handle.classList.add("is-dragging");

    const onMove = (e: PointerEvent) => this.setColumnWidth(col, startWidth + (e.clientX - startX));
    const onUp = () => {
      handle.removeEventListener("pointermove", onMove);
      handle.removeEventListener("pointerup", onUp);
      handle.removeEventListener("pointercancel", onUp);
      handle.classList.remove("is-dragging");
      this.emitResize(col);
    };
    handle.addEventListener("pointermove", onMove);
    handle.addEventListener("pointerup", onUp);
    handle.addEventListener("pointercancel", onUp);
  }

  private onResizeKeydown(col: GkTableColumn, event: KeyboardEvent) {
    const step = event.shiftKey ? 40 : 10;
    const dir = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    event.preventDefault();
    event.stopPropagation();
    this.freezeWidths();
    this.setColumnWidth(col, (this.columnWidths[col.key] ?? 0) + dir * step);
    this.emitResize(col);
  }

  private renderResizeHandle(col: GkTableColumn) {
    return html`
      <span
        part="resize-handle"
        class="resize-handle"
        role="separator"
        aria-orientation="vertical"
        aria-label=${`${this.resizeLabel}: ${col.title ?? col.key}`}
        aria-valuenow=${this.columnWidths[col.key] ?? nothing}
        tabindex="0"
        @pointerdown=${(e: PointerEvent) => this.onResizePointerDown(col, e)}
        @keydown=${(e: KeyboardEvent) => this.onResizeKeydown(col, e)}
        @click=${(e: Event) => e.stopPropagation()}
      ></span>
    `;
  }

  // ---- filters --------------------------------------------------------------

  private filterValuesOf(key: string): unknown[] {
    const map = this.filters && typeof this.filters === "object" ? this.filters : {};
    const values = map[key];
    return Array.isArray(values) ? values : [];
  }

  private isFiltered(key: string): boolean {
    return this.filterValuesOf(key).length > 0;
  }

  private ensureFilterStyles() {
    if (document.getElementById(FILTER_PANEL_STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = FILTER_PANEL_STYLE_ID;
    style.textContent = FILTER_PANEL_CSS;
    document.head.append(style);
  }

  private onFilterButtonClick(col: GkTableColumn, event: Event) {
    event.stopPropagation();
    const btn = event.currentTarget as HTMLElement;
    if (this.filterPanel && this.filterKey === col.key) {
      this.closeFilterPanel(true);
      return;
    }
    this.openFilterPanel(col, btn);
  }

  private openFilterPanel(col: GkTableColumn, trigger: HTMLElement) {
    this.closeFilterPanel(false);
    this.ensureFilterStyles();
    this.filterKey = col.key;
    this.filterDraft = [...this.filterValuesOf(col.key)];
    this.filterTrigger = trigger;
    trigger.setAttribute("aria-expanded", "true");

    const panel = document.createElement("div");
    panel.className = "gk-table-filter-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", `${this.filterLabel}: ${col.title ?? col.key}`);
    this.filterPanel = panel;
    this.renderFilterPanel(col);
    document.body.append(panel);
    this.positionFilterPanel();

    document.addEventListener("pointerdown", this.onFilterOutside, true);
    document.addEventListener("keydown", this.onFilterKeydown, true);
    window.addEventListener("resize", this.positionFilterPanel);
    window.addEventListener("scroll", this.positionFilterPanel, true);
  }

  private renderFilterPanel(col: GkTableColumn) {
    const panel = this.filterPanel;
    if (!panel) return;
    const multiple = col.filterMultiple !== false;
    const selected = new Set(this.filterDraft.map((v) => String(v)));
    const options = document.createElement("div");
    options.className = "gk-table-filter-options";
    options.setAttribute("role", multiple ? "group" : "radiogroup");

    for (const opt of col.filters ?? []) {
      const checked = selected.has(String(opt.value));
      if (multiple) {
        const row = document.createElement("label");
        row.className = "gk-table-filter-option";
        const box = document.createElement("gk-checkbox") as HTMLElement & { checked: boolean };
        box.checked = checked;
        box.setAttribute("aria-label", opt.text);
        box.addEventListener("change", (e) => {
          e.stopPropagation();
          const on = Boolean((e as CustomEvent<{ checked: boolean }>).detail?.checked);
          const without = this.filterDraft.filter((v) => String(v) !== String(opt.value));
          this.filterDraft = on ? [...without, opt.value] : without;
        });
        row.addEventListener("click", (e) => {
          if (e.composedPath().includes(box)) return;
          box.click();
        });
        row.append(box, document.createTextNode(opt.text));
        options.append(row);
      } else {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "gk-table-filter-option";
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", String(checked));
        btn.textContent = opt.text;
        btn.addEventListener("click", () => {
          this.filterDraft = [opt.value];
          this.renderFilterPanel(col);
        });
        options.append(btn);
      }
    }

    const actions = document.createElement("div");
    actions.className = "gk-table-filter-actions";
    const reset = document.createElement("button");
    reset.type = "button";
    reset.dataset.action = "reset";
    reset.textContent = this.filterResetText;
    reset.addEventListener("click", () => this.commitFilter(col.key, []));
    const confirm = document.createElement("button");
    confirm.type = "button";
    confirm.dataset.action = "confirm";
    confirm.textContent = this.filterConfirmText;
    confirm.addEventListener("click", () => this.commitFilter(col.key, this.filterDraft));
    actions.append(reset, confirm);
    panel.replaceChildren(options, actions);
  }

  private commitFilter(key: string, values: unknown[]) {
    const next: GkTableFilters = { ...(this.filters ?? {}) };
    if (values.length) next[key] = [...values];
    else delete next[key];
    this.filters = next;
    this.emit<GkTableFilterChangeDetail>("filter-change", {
      key,
      values: [...values],
      filters: next,
    });
    this.closeFilterPanel(true);
  }

  private closeFilterPanel(restoreFocus: boolean) {
    if (!this.filterPanel) return;
    this.filterPanel.remove();
    this.filterPanel = null;
    this.filterTrigger?.setAttribute("aria-expanded", "false");
    if (restoreFocus) this.filterTrigger?.focus();
    this.filterTrigger = null;
    this.filterKey = "";
    this.filterDraft = [];
    document.removeEventListener("pointerdown", this.onFilterOutside, true);
    document.removeEventListener("keydown", this.onFilterKeydown, true);
    window.removeEventListener("resize", this.positionFilterPanel);
    window.removeEventListener("scroll", this.positionFilterPanel, true);
  }

  private onFilterOutside = (event: Event) => {
    const path = event.composedPath();
    const target = event.target as Node | null;
    if (this.filterPanel && (path.includes(this.filterPanel) || (target && this.filterPanel.contains(target)))) {
      return;
    }
    if (this.filterTrigger && (path.includes(this.filterTrigger) || this.filterTrigger === target)) {
      return;
    }
    this.closeFilterPanel(false);
  };

  private onFilterKeydown = (event: KeyboardEvent) => {
    if (event.key !== "Escape") return;
    event.stopPropagation();
    this.closeFilterPanel(true);
  };

  private positionFilterPanel = () => {
    if (!this.filterPanel || !this.filterTrigger) return;
    const trigger = this.filterTrigger.getBoundingClientRect();
    const rect = this.filterPanel.getBoundingClientRect();
    const pos = computeTooltipPosition({
      placement: "bottom",
      trigger,
      width: rect.width || 160,
      height: rect.height || 80,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      offset: 4,
    });
    this.filterPanel.style.top = `${pos.top}px`;
    this.filterPanel.style.left = `${pos.left}px`;
  };

  private renderFilterButton(col: GkTableColumn) {
    const active = this.isFiltered(col.key);
    return html`
      <button
        type="button"
        part="filter-button"
        class=${classMap({ "filter-button": true, "is-active": active })}
        aria-haspopup="dialog"
        aria-expanded="false"
        aria-label=${`${this.filterLabel}: ${col.title ?? col.key}`}
        @click=${(e: Event) => this.onFilterButtonClick(col, e)}
      >
        ${FILTER_ICON}
      </button>
    `;
  }

  // ---- summary --------------------------------------------------------------

  private summaryCell(col: GkTableColumn, isFirst: boolean): unknown {
    if (this.summaryRender) {
      const custom = this.summaryRender(col, this.rows);
      if (custom !== undefined && custom !== null && custom !== "") return custom;
    }
    if (this.summary && col.key in this.summary) {
      const v = this.summary[col.key];
      return v === undefined || v === null ? "" : String(v);
    }
    if (col.summary === "count") return String(this.rows.length);
    if (col.summary === "sum") {
      const total = this.rows.reduce((acc, row) => {
        const n = Number(getCellValue(row, col.key));
        return acc + (Number.isFinite(n) ? n : 0);
      }, 0);
      return String(total);
    }
    return isFirst ? this.summaryLabel : "";
  }

  private renderSummary() {
    if (!this.showSummary || this.loading) return nothing;
    const expandCell = this.cellBase("__expand");
    const selectCell = this.cellBase("__select");
    return html`
      <tfoot part="summary">
        <tr>
          ${this.expandable
            ? html`<td
                part="td summary expand"
                class=${`expand-cell ${expandCell.cls}`.trim()}
                style=${expandCell.style}
              ></td>`
            : nothing}
          ${this.selectable
            ? html`<td
                part="td summary selection"
                class=${`selection-cell ${selectCell.cls}`.trim()}
                style=${selectCell.style}
              ></td>`
            : nothing}
          ${this.cols.map((col, i) => {
            const base = this.cellBase(col.key, col);
            return html`
              <td
                part="td summary"
                class=${`${this.alignClass(col)} ${base.cls}`.trim()}
                style=${base.style}
              >
                <slot name=${`summary-${col.key}`}>${this.summaryCell(col, i === 0)}</slot>
              </td>
            `;
          })}
        </tr>
      </tfoot>
    `;
  }

  private onFooterSlotChange = (event: Event) => {
    const slot = event.target as HTMLSlotElement;
    this.hasFooter = slot.assignedNodes({ flatten: true }).some((node) => {
      if (node.nodeType === Node.TEXT_NODE) return Boolean(node.textContent?.trim());
      return node.nodeType === Node.ELEMENT_NODE;
    });
  };

  // ---- render ---------------------------------------------------------------

  private renderSortButton(col: GkTableColumn, order: GkTableSortOrder | null) {
    return html`
      <button
        type="button"
        part="sort-button"
        class=${classMap({ "sort-button": true, "is-ascend": order === "ascend", "is-descend": order === "descend" })}
        @click=${() => this.onSortClick(col)}
      >
        <span class="sort-label"><slot name=${`header-${col.key}`}>${col.title ?? col.key}</slot></span>
        <span part="sort-icon" class="sort-icon">${SORT_ICON}</span>
      </button>
    `;
  }

  private get expandedSet(): Set<string> {
    const keys = Array.isArray(this.expandedKeys) ? this.expandedKeys : [];
    return new Set(keys.map((k) => String(k)));
  }

  private toggleExpand(row: GkTableRow, index: number) {
    const key = this.rawKeyOf(row, index);
    const keyStr = String(key);
    const current = Array.isArray(this.expandedKeys) ? this.expandedKeys : [];
    const wasOpen = this.expandedSet.has(keyStr);
    const next = wasOpen ? current.filter((k) => String(k) !== keyStr) : [...current, key];
    this.expandedKeys = next;
    this.emit<GkTableExpandChangeDetail>("expand-change", {
      expandedKeys: next,
      row,
      index,
      key,
      expanded: !wasOpen,
    });
  }

  /** `class`, `style` and data attributes shared by the header and body cells of a column. */
  private cellBase(id: string, col?: GkTableColumn) {
    const f = this.fixedAttrs(id, col);
    return { cls: f.cls, style: f.style, side: f.side };
  }

  private renderHeader() {
    const rows = this.rows;
    const selected = this.selectedSet;
    let selectableCount = 0;
    let pageSelected = 0;
    rows.forEach((row, i) => {
      if (!this.canSelect(row, i)) return;
      selectableCount += 1;
      if (selected.has(this.keyOf(row, i))) pageSelected += 1;
    });
    const all = selectableCount > 0 && pageSelected === selectableCount;
    const some = pageSelected > 0 && !all;
    const expandCell = this.cellBase("__expand");
    const selectCell = this.cellBase("__select");

    return html`
      <thead part="head">
        <tr>
          ${this.expandable
            ? html`
                <th
                  part="th expand"
                  scope="col"
                  class=${`expand-cell ${expandCell.cls}`.trim()}
                  style=${expandCell.style}
                  data-fixed-side=${expandCell.side ?? nothing}
                  data-fixed-id=${expandCell.side ? "__expand" : nothing}
                  aria-label=${this.expandLabel}
                ></th>
              `
            : nothing}
          ${this.selectable
            ? html`
                <th
                  part="th selection"
                  scope="col"
                  class=${`selection-cell ${selectCell.cls}`.trim()}
                  style=${selectCell.style}
                  data-fixed-side=${selectCell.side ?? nothing}
                  data-fixed-id=${selectCell.side ? "__select" : nothing}
                >
                  <gk-checkbox
                    size=${this.size === "lg" ? "md" : "sm"}
                    aria-label=${this.selectAllLabel}
                    .checked=${all}
                    .indeterminate=${some}
                    ?disabled=${this.loading || selectableCount === 0}
                    @change=${(e: Event) => this.onToggleAll(e)}
                  ></gk-checkbox>
                </th>
              `
            : nothing}
          ${this.cols.map((col) => {
            const order = this.activeOrderFor(col);
            const base = this.cellBase(col.key, col);
            const ariaSort = col.sortable
              ? order === "ascend"
                ? "ascending"
                : order === "descend"
                  ? "descending"
                  : "none"
              : nothing;
            return html`
              <th
                part="th"
                scope="col"
                class=${`${this.alignClass(col)} ${base.cls}`.trim()}
                style=${`${this.colStyle(col)}${base.style}`}
                data-col-key=${col.key}
                data-fixed-side=${base.side ?? nothing}
                data-fixed-id=${base.side ? col.key : nothing}
                aria-sort=${ariaSort}
              >
                <span class="th-inner">
                  ${col.sortable
                    ? this.renderSortButton(col, order)
                    : html`<slot name=${`header-${col.key}`}>${col.title ?? col.key}</slot>`}
                  ${col.filters?.length ? this.renderFilterButton(col) : nothing}
                </span>
                ${col.resizable ? this.renderResizeHandle(col) : nothing}
              </th>
            `;
          })}
        </tr>
      </thead>
    `;
  }

  private renderExpandRow(row: GkTableRow, index: number, keyStr: string) {
    return html`
      <tr part="expand-row" class="expand-row" data-expand-for=${keyStr}>
        <td class="expand-content-cell" colspan=${this.columnCount}>
          <div part="expand-content" class="expand-content">
            <slot name=${`expand-${keyStr}`}>${this.expandRender ? this.expandRender(row, index) : nothing}</slot>
          </div>
        </td>
      </tr>
    `;
  }

  private renderRow(row: GkTableRow, index: number): unknown {
    const keyStr = this.keyOf(row, index);
    // Returned as a list instead of one template: a child expression at the root of a
    // template, next to a <tr>, is not parsed reliably by every HTML parser.
    const open = this.expandable && this.expandedSet.has(keyStr);
    return open
      ? [this.renderDataRow(row, index, keyStr), this.renderExpandRow(row, index, keyStr)]
      : this.renderDataRow(row, index, keyStr);
  }

  private renderDataRow(row: GkTableRow, index: number, keyStr: string) {
    const isSelected = this.selectable && this.selectedSet.has(keyStr);
    const isExpanded = this.expandable && this.expandedSet.has(keyStr);
    const isCurrent =
      this.highlightCurrent &&
      this.currentKey !== "" &&
      this.currentKey !== null &&
      this.currentKey !== undefined &&
      String(this.currentKey) === keyStr;
    const expandCell = this.cellBase("__expand");
    const selectCell = this.cellBase("__select");

    return html`
      <tr
        part="row"
        class=${classMap({
          "data-row": true,
          "stripe-row": this.stripe && index % 2 === 1,
          selected: isSelected,
          current: isCurrent,
          expanded: isExpanded,
          interactive: this.highlightCurrent,
        })}
        data-row-key=${keyStr}
        tabindex=${this.highlightCurrent ? 0 : nothing}
        aria-selected=${this.selectable || this.highlightCurrent ? String(isSelected || isCurrent) : nothing}
        @click=${(e: MouseEvent) => this.onRowClick(row, index, e)}
        @keydown=${(e: KeyboardEvent) => this.onRowKeydown(row, index, e)}
      >
        ${this.expandable
          ? html`
              <td
                part="td expand"
                class=${`expand-cell ${expandCell.cls}`.trim()}
                style=${expandCell.style}
              >
                <button
                  type="button"
                  part="expand-button"
                  class=${classMap({ "expand-button": true, "is-open": isExpanded })}
                  aria-expanded=${String(isExpanded)}
                  aria-label=${this.expandLabel}
                  @click=${() => this.toggleExpand(row, index)}
                >
                  ${EXPAND_ICON}
                </button>
              </td>
            `
          : nothing}
        ${this.selectable
          ? html`
              <td
                part="td selection"
                class=${`selection-cell ${selectCell.cls}`.trim()}
                style=${selectCell.style}
              >
                <gk-checkbox
                  size=${this.size === "lg" ? "md" : "sm"}
                  aria-label=${this.selectRowLabel}
                  .checked=${isSelected}
                  ?disabled=${!this.canSelect(row, index)}
                  @change=${(e: Event) => this.onToggleRow(row, index, e)}
                ></gk-checkbox>
              </td>
            `
          : nothing}
        ${this.cols.map((col) => {
          const base = this.cellBase(col.key, col);
          return html`
            <td
              part="td"
              class=${`${this.alignClass(col)} ${base.cls}`.trim()}
              style=${base.style}
            >
              <slot name=${`cell-${col.key}-${keyStr}`}>${this.cellContent(col, row, index)}</slot>
            </td>
          `;
        })}
      </tr>
    `;
  }

  private renderLoading() {
    const expandCell = this.cellBase("__expand");
    const selectCell = this.cellBase("__select");
    return Array.from({ length: this.skeletonCount }, (_, i) =>
      this.cols.length
        ? html`
            <tr part="row" class="loading-row" data-loading-row=${i}>
              ${this.expandable
                ? html`<td
                    part="td expand"
                    class=${`expand-cell ${expandCell.cls}`.trim()}
                    style=${expandCell.style}
                  ></td>`
                : nothing}
              ${this.selectable
                ? html`<td
                    part="td selection"
                    class=${`selection-cell ${selectCell.cls}`.trim()}
                    style=${selectCell.style}
                  ></td>`
                : nothing}
              ${this.cols.map((col) => {
                const base = this.cellBase(col.key, col);
                return html`
                  <td
                    part="td"
                    class=${`${this.alignClass(col)} ${base.cls}`.trim()}
                    style=${base.style}
                  >
                    <gk-skeleton class="skeleton-cell" height="1em"></gk-skeleton>
                  </td>
                `;
              })}
            </tr>
          `
        : html`<tr class="loading-row"><td colspan=${this.columnCount}></td></tr>`,
    );
  }

  private renderEmpty() {
    return html`
      <tr part="row" class="state-row">
        <td class="state-cell" colspan=${this.columnCount}>
          <div part="empty" class="empty">
            <slot name="empty">
              <gk-empty description=${this.emptyText} image-size="64"></gk-empty>
            </slot>
          </div>
        </td>
      </tr>
    `;
  }

  private renderBody(): unknown {
    if (this.loading) return this.renderLoading();
    const rows = this.rows;
    if (rows.length === 0) return this.renderEmpty();
    return repeat(
      rows,
      (row, i) => this.keyOf(row, i),
      (row, i) => this.renderRow(row, i),
    );
  }

  render() {
    const maxHeight = toCssSize(this.maxHeight);
    const scrollX = toCssSize(this.scrollX);
    const hasFixed = this.hasFixedLeft || this.hasFixedRight;
    return html`
      <div
        part="wrapper"
        class=${classMap({
          scroll: Boolean(maxHeight),
          "shadow-left": this.shadowLeft,
          "shadow-right": this.shadowRight,
        })}
        style=${maxHeight ? `max-height:${maxHeight}` : nothing}
        @scroll=${this.onWrapperScroll}
      >
        <table
          part="table"
          class=${classMap({ "has-fixed": hasFixed, "has-resizable": this.cols.some((c) => c.resizable) })}
          style=${scrollX ? `min-width:${scrollX}` : nothing}
        >
          ${this.renderHeader()}
          <tbody part="body">
            ${this.renderBody()}
          </tbody>
          ${this.renderSummary()}
        </table>
      </div>
      <div part="footer" class="footer" ?hidden=${!this.hasFooter}>
        <slot name="footer" @slotchange=${this.onFooterSlotChange}></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-table": GkTable;
  }
}
