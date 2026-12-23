import { afterEach, describe, it, expect, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-table.js";
import type { GkTable, GkTableColumn } from "./gk-table.js";

const q = (el: GkTable, sel: string) => el.shadowRoot?.querySelector(sel) as HTMLElement | null;
const qa = (el: GkTable, sel: string) =>
  Array.from(el.shadowRoot?.querySelectorAll(sel) ?? []) as HTMLElement[];

const panel = () => document.querySelector(".gk-table-filter-panel") as HTMLElement | null;

afterEach(() => {
  document.querySelectorAll(".gk-table-filter-panel").forEach((node) => node.remove());
});

const columns: GkTableColumn[] = [
  {
    key: "role",
    title: "Role",
    filters: [
      { text: "Admin", value: "Admin" },
      { text: "Member", value: "Member" },
    ],
  },
  { key: "age", title: "Age", align: "right", summary: "sum" },
  { key: "name", title: "Name", summary: "count" },
];

const data = [
  { id: 1, name: "Ada", role: "Admin", age: 36 },
  { id: 2, name: "Linus", role: "Member", age: 54 },
];

async function make() {
  const el = await fixture<GkTable>(html`<gk-table></gk-table>`);
  el.columns = columns;
  el.data = data;
  await el.updateComplete;
  return el;
}

describe("gk-table filters", () => {
  it("shows a filter button only for columns that declare filters", async () => {
    const el = await make();
    expect(qa(el, '[part="filter-button"]')).toHaveLength(1);
    const btn = q(el, '[part="filter-button"]') as HTMLButtonElement;
    expect(btn.getAttribute("aria-haspopup")).toBe("dialog");
    expect(btn.getAttribute("aria-expanded")).toBe("false");
    expect(btn.getAttribute("aria-label")).toContain("Role");
  });

  it("opens a portaled panel and does not change data on its own", async () => {
    const el = await make();
    (q(el, '[part="filter-button"]') as HTMLButtonElement).click();
    await el.updateComplete;
    expect(panel()).toBeTruthy();
    expect(panel()?.querySelectorAll("gk-checkbox")).toHaveLength(2);
    expect(el.data).toEqual(data);
  });

  it("confirm emits filter-change with the chosen values and updates filters", async () => {
    const el = await make();
    const spy = vi.fn();
    el.addEventListener("filter-change", spy);
    (q(el, '[part="filter-button"]') as HTMLButtonElement).click();
    await el.updateComplete;
    const boxes = Array.from(panel()!.querySelectorAll("gk-checkbox")) as HTMLElement[];
    boxes[0].dispatchEvent(
      new CustomEvent("change", { detail: { checked: true }, bubbles: true, composed: true }),
    );
    (panel()!.querySelector('[data-action="confirm"]') as HTMLButtonElement).click();
    await el.updateComplete;
    expect(spy).toHaveBeenCalledTimes(1);
    const ev = spy.mock.calls[0][0] as CustomEvent;
    expect(ev.bubbles).toBe(true);
    expect(ev.composed).toBe(true);
    expect(ev.detail).toEqual({
      key: "role",
      values: ["Admin"],
      filters: { role: ["Admin"] },
    });
    expect(el.filters).toEqual({ role: ["Admin"] });
    expect(panel()).toBeNull();
    expect(el.data).toEqual(data);
    expect((q(el, '[part="filter-button"]') as HTMLElement).classList.contains("is-active")).toBe(
      true,
    );
  });

  it("reset clears that column and emits empty values", async () => {
    const el = await make();
    el.filters = { role: ["Member"] };
    await el.updateComplete;
    const spy = vi.fn();
    el.addEventListener("filter-change", spy);
    (q(el, '[part="filter-button"]') as HTMLButtonElement).click();
    await el.updateComplete;
    (panel()!.querySelector('[data-action="reset"]') as HTMLButtonElement).click();
    await el.updateComplete;
    expect(el.filters).toEqual({});
    expect((spy.mock.calls[0][0] as CustomEvent).detail).toEqual({
      key: "role",
      values: [],
      filters: {},
    });
  });

  it("filterMultiple false keeps a single value", async () => {
    const el = await fixture<GkTable>(html`<gk-table></gk-table>`);
    el.columns = [
      {
        key: "role",
        title: "Role",
        filterMultiple: false,
        filters: [
          { text: "Admin", value: "Admin" },
          { text: "Member", value: "Member" },
        ],
      },
    ];
    el.data = data;
    await el.updateComplete;
    const spy = vi.fn();
    el.addEventListener("filter-change", spy);
    (q(el, '[part="filter-button"]') as HTMLButtonElement).click();
    await el.updateComplete;
    expect(panel()?.querySelectorAll('[role="radio"]')).toHaveLength(2);
    (panel()!.querySelectorAll('[role="radio"]')[1] as HTMLElement).click();
    (panel()!.querySelector('[data-action="confirm"]') as HTMLButtonElement).click();
    await el.updateComplete;
    expect((spy.mock.calls[0][0] as CustomEvent).detail.values).toEqual(["Member"]);
  });

  it("Escape closes the panel without emitting", async () => {
    const el = await make();
    const spy = vi.fn();
    el.addEventListener("filter-change", spy);
    (q(el, '[part="filter-button"]') as HTMLButtonElement).click();
    await el.updateComplete;
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await el.updateComplete;
    expect(panel()).toBeNull();
    expect(spy).not.toHaveBeenCalled();
    expect(el.filters).toEqual({});
  });

  it("reads filters from a JSON attribute", async () => {
    const el = await fixture<GkTable>(
      html`<gk-table filters='{"role":["Admin"]}'></gk-table>`,
    );
    expect(el.filters).toEqual({ role: ["Admin"] });
  });
});

describe("gk-table summary", () => {
  it("does not render a summary row by default", async () => {
    const el = await make();
    expect(q(el, "tfoot")).toBeNull();
  });

  it("renders sum and count summaries", async () => {
    const el = await make();
    el.showSummary = true;
    await el.updateComplete;
    const cells = qa(el, "tfoot td").map((td) => td.textContent?.trim());
    expect(cells).toEqual(["Total", "90", "2"]);
  });

  it("uses a custom summary label", async () => {
    const el = await make();
    el.showSummary = true;
    el.summaryLabel = "合計";
    await el.updateComplete;
    expect(q(el, "tfoot td")?.textContent?.trim()).toBe("合計");
  });

  it("summaryRender overrides the built-in value", async () => {
    const el = await make();
    el.showSummary = true;
    el.summaryRender = (col) => (col.key === "age" ? "avg" : "");
    await el.updateComplete;
    expect(qa(el, "tfoot td")[1].textContent?.trim()).toBe("avg");
  });

  it("a summary-<key> slot replaces that cell", async () => {
    const el = await fixture<GkTable>(
      html`<gk-table show-summary><strong slot="summary-age">slot</strong></gk-table>`,
    );
    el.columns = columns;
    el.data = data;
    await el.updateComplete;
    expect(q(el, 'slot[name="summary-age"]')).toBeTruthy();
  });

  it("hides the summary while loading", async () => {
    const el = await make();
    el.showSummary = true;
    el.loading = true;
    await el.updateComplete;
    expect(q(el, "tfoot")).toBeNull();
  });

  it("selection and expand columns add empty summary cells", async () => {
    const el = await make();
    el.selectable = true;
    el.expandable = true;
    el.showSummary = true;
    await el.updateComplete;
    expect(qa(el, "tfoot td")).toHaveLength(5);
  });
});

describe("gk-table footer slot", () => {
  it("renders the footer slot below the wrapper", async () => {
    const el = await fixture<GkTable>(
      html`<gk-table><div slot="footer">pages</div></gk-table>`,
    );
    el.columns = columns;
    el.data = data;
    await el.updateComplete;
    const footer = q(el, '[part="footer"]');
    expect(footer).toBeTruthy();
    expect(footer?.querySelector('slot[name="footer"]')).toBeTruthy();
    expect(q(el, '[part="wrapper"]')?.nextElementSibling).toBe(footer);
  });

  it("hides the footer part when the slot is empty", async () => {
    const el = await make();
    const footer = q(el, '[part="footer"]') as HTMLElement | null;
    expect(footer?.hidden).toBe(true);
  });
});
