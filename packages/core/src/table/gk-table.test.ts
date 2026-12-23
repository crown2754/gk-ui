import { describe, it, expect } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-table.js";
import { getCellValue } from "./gk-table.js";
import type { GkTable, GkTableColumn } from "./gk-table.js";

const q = (el: GkTable, sel: string) => el.shadowRoot?.querySelector(sel) as HTMLElement | null;
const qa = (el: GkTable, sel: string) =>
  Array.from(el.shadowRoot?.querySelectorAll(sel) ?? []) as HTMLElement[];

const columns: GkTableColumn[] = [
  { key: "name", title: "Name" },
  { key: "age", title: "Age", align: "right", width: 80 },
  { key: "owner.city", title: "City" },
];

const data = [
  { id: 1, name: "Ada", age: 36, owner: { city: "London" } },
  { id: 2, name: "Linus", age: 54, owner: { city: "Portland" } },
];

async function make(extra = "") {
  const el = await fixture<GkTable>(html`<gk-table></gk-table>`);
  el.columns = columns;
  el.data = data;
  if (extra) el.setAttribute(extra, "");
  await el.updateComplete;
  return el;
}

describe("getCellValue", () => {
  it("reads direct and dotted paths", () => {
    expect(getCellValue({ a: 1 }, "a")).toBe(1);
    expect(getCellValue({ a: { b: 2 } }, "a.b")).toBe(2);
    expect(getCellValue({ "a.b": 3 }, "a.b")).toBe(3);
    expect(getCellValue({ a: null }, "a.b")).toBeUndefined();
  });
});

describe("gk-table", () => {
  it("has defaults", async () => {
    const el = await fixture<GkTable>(html`<gk-table></gk-table>`);
    expect(el.columns).toEqual([]);
    expect(el.data).toEqual([]);
    expect(el.rowKey).toBe("id");
    expect(el.size).toBe("md");
    expect(el.stripe).toBe(false);
    expect(el.bordered).toBe(false);
    expect(el.loading).toBe(false);
    expect(el.emptyText).toBe("No data");
  });

  it("renders headers and cells", async () => {
    const el = await make();
    expect(qa(el, "th").map((t) => t.textContent?.trim())).toEqual(["Name", "Age", "City"]);
    const rows = qa(el, "tbody tr");
    expect(rows).toHaveLength(2);
    expect(Array.from(rows[0].querySelectorAll("td")).map((t) => t.textContent?.trim())).toEqual([
      "Ada",
      "36",
      "London",
    ]);
    expect(rows[1].dataset.rowKey).toBe("2");
  });

  it("falls back to the key as header title and the index as row key", async () => {
    const el = await fixture<GkTable>(html`<gk-table></gk-table>`);
    el.columns = [{ key: "label" }];
    el.data = [{ label: "x" }, { label: "y" }];
    await el.updateComplete;
    expect(q(el, "th")?.textContent?.trim()).toBe("label");
    expect(qa(el, "tbody tr").map((r) => r.dataset.rowKey)).toEqual(["0", "1"]);
  });

  it("renders null and undefined values as empty text", async () => {
    const el = await fixture<GkTable>(html`<gk-table></gk-table>`);
    el.columns = [{ key: "a" }, { key: "b" }];
    el.data = [{ id: 1, a: null }];
    await el.updateComplete;
    const tds = qa(el, "tbody td");
    expect(tds.map((t) => t.textContent?.trim())).toEqual(["", ""]);
  });

  it("applies align classes and width", async () => {
    const el = await make();
    const ths = qa(el, "th");
    expect(ths[1].classList.contains("align-right")).toBe(true);
    expect(ths[1].getAttribute("style")).toContain("width:80px");
    expect(qa(el, "tbody tr:first-child td")[1].classList.contains("align-right")).toBe(true);
    expect(ths[0].classList.contains("align-right")).toBe(false);
  });

  it("supports column render functions", async () => {
    const el = await fixture<GkTable>(html`<gk-table></gk-table>`);
    el.columns = [{ key: "name", render: (row) => html`<b>${String(row.name).toUpperCase()}</b>` }];
    el.data = [{ id: 1, name: "ada" }];
    await el.updateComplete;
    expect(q(el, "tbody td b")?.textContent).toBe("ADA");
  });

  it("exposes per-row cell slots and header slots", async () => {
    const el = await make();
    expect(q(el, 'slot[name="cell-name-1"]')).toBeTruthy();
    expect(q(el, 'slot[name="cell-age-2"]')).toBeTruthy();
    expect(q(el, 'slot[name="header-name"]')).toBeTruthy();
  });

  it("shows the empty state when there is no data", async () => {
    const el = await fixture<GkTable>(html`<gk-table empty-text="Nothing"></gk-table>`);
    el.columns = columns;
    await el.updateComplete;
    const td = q(el, "td.state-cell");
    expect(td?.getAttribute("colspan")).toBe("3");
    expect(q(el, "gk-empty")?.getAttribute("description")).toBe("Nothing");
    expect(q(el, 'slot[name="empty"]')).toBeTruthy();
  });

  it("shows skeleton rows while loading and sets aria-busy", async () => {
    const el = await make();
    el.loading = true;
    el.loadingRows = 3;
    await el.updateComplete;
    expect(qa(el, "tr.loading-row")).toHaveLength(3);
    expect(qa(el, "gk-skeleton")).toHaveLength(9);
    expect(el.getAttribute("aria-busy")).toBe("true");
    expect(q(el, 'slot[name="cell-name-1"]')).toBeNull();

    el.loading = false;
    await el.updateComplete;
    expect(el.hasAttribute("aria-busy")).toBe(false);
    expect(qa(el, "tbody tr")).toHaveLength(2);
  });

  it("falls back to 5 loading rows for invalid values", async () => {
    const el = await make();
    el.loading = true;
    el.loadingRows = "abc" as unknown as number;
    await el.updateComplete;
    expect(qa(el, "tr.loading-row")).toHaveLength(5);
  });

  it("reflects size, stripe and bordered", async () => {
    const el = await fixture<GkTable>(html`<gk-table size="sm" stripe bordered></gk-table>`);
    expect(el.size).toBe("sm");
    expect(el.stripe).toBe(true);
    expect(el.bordered).toBe(true);
  });

  it("sets max-height on the wrapper", async () => {
    const el = await fixture<GkTable>(html`<gk-table max-height="240"></gk-table>`);
    expect(q(el, '[part="wrapper"]')?.getAttribute("style")).toContain("max-height:240px");
    const el2 = await fixture<GkTable>(html`<gk-table max-height="20rem"></gk-table>`);
    expect(q(el2, '[part="wrapper"]')?.getAttribute("style")).toContain("max-height:20rem");
    const el3 = await fixture<GkTable>(html`<gk-table></gk-table>`);
    expect(q(el3, '[part="wrapper"]')?.hasAttribute("style")).toBe(false);
  });

  it("parses JSON columns and data attributes", async () => {
    const el = await fixture<GkTable>(
      html`<gk-table
        columns='[{"key":"n","title":"N"}]'
        data='[{"id":1,"n":"one"}]'
      ></gk-table>`,
    );
    expect(q(el, "th")?.textContent?.trim()).toBe("N");
    expect(q(el, "tbody td")?.textContent?.trim()).toBe("one");
  });

  it("ignores invalid JSON attributes", async () => {
    const el = await fixture<GkTable>(html`<gk-table columns="nope" data="{"></gk-table>`);
    expect(el.columns).toEqual([]);
    expect(el.data).toEqual([]);
  });

  it("tolerates non-array columns and data set as properties", async () => {
    const el = await fixture<GkTable>(html`<gk-table></gk-table>`);
    (el as unknown as { columns: unknown }).columns = null;
    (el as unknown as { data: unknown }).data = undefined;
    await el.updateComplete;
    expect(q(el, "table")).toBeTruthy();
  });

  it("uses a custom row-key", async () => {
    const el = await fixture<GkTable>(html`<gk-table row-key="code"></gk-table>`);
    el.columns = [{ key: "name" }];
    el.data = [{ code: "A1", name: "x" }];
    await el.updateComplete;
    expect(q(el, "tbody tr")?.dataset.rowKey).toBe("A1");
    expect(q(el, 'slot[name="cell-name-A1"]')).toBeTruthy();
  });
});