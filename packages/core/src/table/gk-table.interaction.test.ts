import { describe, it, expect } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-table.js";
import { nextSortOrder } from "./gk-table.js";
import type { GkTable, GkTableColumn } from "./gk-table.js";

const q = (el: GkTable, sel: string) => el.shadowRoot?.querySelector(sel) as HTMLElement | null;
const qa = (el: GkTable, sel: string) =>
  Array.from(el.shadowRoot?.querySelectorAll(sel) ?? []) as HTMLElement[];

const columns: GkTableColumn[] = [
  { key: "name", title: "Name", sortable: true },
  { key: "age", title: "Age", sortable: true, align: "right" },
  { key: "city", title: "City" },
];

const data = [
  { id: 1, name: "Ada", age: 36, city: "London" },
  { id: 2, name: "Linus", age: 54, city: "Portland" },
  { id: 3, name: "Grace", age: 85, city: "New York" },
];

async function make(attrs: Partial<GkTable> = {}) {
  const el = await fixture<GkTable>(html`<gk-table></gk-table>`);
  el.columns = columns;
  el.data = data;
  Object.assign(el, attrs);
  await el.updateComplete;
  return el;
}

function spy(el: GkTable, name: string) {
  const calls: CustomEvent[] = [];
  el.addEventListener(name, (e) => calls.push(e as CustomEvent));
  return calls;
}

async function toggle(el: GkTable, box: HTMLElement) {
  box.click();
  await el.updateComplete;
}

describe("nextSortOrder", () => {
  it("cycles none -> ascend -> descend -> none", () => {
    expect(nextSortOrder("")).toBe("ascend");
    expect(nextSortOrder(null)).toBe("ascend");
    expect(nextSortOrder("ascend")).toBe("descend");
    expect(nextSortOrder("descend")).toBeNull();
  });
});

describe("gk-table sorting", () => {
  it("renders sort buttons only for sortable columns with aria-sort", async () => {
    const el = await make();
    const ths = qa(el, "th");
    expect(ths[0].querySelector("button")).toBeTruthy();
    expect(ths[1].querySelector("button")).toBeTruthy();
    expect(ths[2].querySelector("button")).toBeNull();
    expect(ths[0].getAttribute("aria-sort")).toBe("none");
    expect(ths[2].hasAttribute("aria-sort")).toBe(false);
  });

  it("cycles order on click and emits sort-change", async () => {
    const el = await make();
    const events = spy(el, "sort-change");
    const btn = () => qa(el, "th")[0].querySelector("button") as HTMLElement;

    btn().click();
    await el.updateComplete;
    expect(events[0].detail).toEqual({ key: "name", order: "ascend" });
    expect(el.sortKey).toBe("name");
    expect(el.sortOrder).toBe("ascend");
    expect(qa(el, "th")[0].getAttribute("aria-sort")).toBe("ascending");
    expect(btn().classList.contains("is-ascend")).toBe(true);

    btn().click();
    await el.updateComplete;
    expect(events[1].detail).toEqual({ key: "name", order: "descend" });
    expect(qa(el, "th")[0].getAttribute("aria-sort")).toBe("descending");

    btn().click();
    await el.updateComplete;
    expect(events[2].detail).toEqual({ key: null, order: null });
    expect(el.sortKey).toBe("");
    expect(el.sortOrder).toBe("");
  });

  it("starts ascending when switching to another column", async () => {
    const el = await make({ sortKey: "name", sortOrder: "descend" });
    const events = spy(el, "sort-change");
    (qa(el, "th")[1].querySelector("button") as HTMLElement).click();
    await el.updateComplete;
    expect(events[0].detail).toEqual({ key: "age", order: "ascend" });
    expect(qa(el, "th")[0].getAttribute("aria-sort")).toBe("none");
  });

  it("does not reorder the data itself", async () => {
    const el = await make();
    (qa(el, "th")[0].querySelector("button") as HTMLElement).click();
    await el.updateComplete;
    expect(qa(el, "tbody tr").map((r) => r.dataset.rowKey)).toEqual(["1", "2", "3"]);
  });

  it("reads sort-key and sort-order attributes", async () => {
    const el = await fixture<GkTable>(
      html`<gk-table sort-key="age" sort-order="descend"></gk-table>`,
    );
    el.columns = columns;
    await el.updateComplete;
    expect(qa(el, "th")[1].getAttribute("aria-sort")).toBe("descending");
  });

  it("ignores an invalid sort-order", async () => {
    const el = await make({ sortKey: "name", sortOrder: "sideways" as never });
    expect(qa(el, "th")[0].getAttribute("aria-sort")).toBe("none");
  });

  it("keeps header slots working inside the sort button", async () => {
    const el = await make();
    expect(q(el, 'th button slot[name="header-name"]')).toBeTruthy();
  });
});

describe("gk-table selection", () => {
  it("adds a checkbox column when selectable", async () => {
    const el = await make({ selectable: true });
    expect(qa(el, "thead gk-checkbox")).toHaveLength(1);
    expect(qa(el, "tbody gk-checkbox")).toHaveLength(3);
    expect(qa(el, "thead th")).toHaveLength(4);
  });

  it("has no checkbox column by default", async () => {
    const el = await make();
    expect(qa(el, "gk-checkbox")).toHaveLength(0);
  });

  it("selects a row, emits selection-change, and reflects state", async () => {
    const el = await make({ selectable: true });
    const events = spy(el, "selection-change");
    await toggle(el, qa(el, "tbody gk-checkbox")[1]);
    expect(events).toHaveLength(1);
    expect(events[0].detail.selectedKeys).toEqual([2]);
    expect(events[0].detail.selectedRows).toEqual([data[1]]);
    expect(el.selectedKeys).toEqual([2]);
    expect(qa(el, "tbody tr")[1].classList.contains("selected")).toBe(true);
    const header = q(el, "thead gk-checkbox") as unknown as { indeterminate: boolean; checked: boolean };
    expect(header.indeterminate).toBe(true);
    expect(header.checked).toBe(false);
  });

  it("deselects a row", async () => {
    const el = await make({ selectable: true, selectedKeys: [1, 2] });
    const events = spy(el, "selection-change");
    await toggle(el, qa(el, "tbody gk-checkbox")[0]);
    expect(events[0].detail.selectedKeys).toEqual([2]);
    expect(qa(el, "tbody tr")[0].classList.contains("selected")).toBe(false);
  });

  it("does not leak the checkbox change event out of the table", async () => {
    const el = await make({ selectable: true });
    const leaked = spy(el, "change");
    await toggle(el, qa(el, "tbody gk-checkbox")[0]);
    await toggle(el, q(el, "thead gk-checkbox") as HTMLElement);
    expect(leaked).toHaveLength(0);
  });

  it("select all selects every row and shows a checked header", async () => {
    const el = await make({ selectable: true });
    const events = spy(el, "selection-change");
    await toggle(el, q(el, "thead gk-checkbox") as HTMLElement);
    expect(events[0].detail.selectedKeys).toEqual([1, 2, 3]);
    expect(events[0].detail.selectedRows).toEqual(data);
    const header = q(el, "thead gk-checkbox") as unknown as { indeterminate: boolean; checked: boolean };
    expect(header.checked).toBe(true);
    expect(header.indeterminate).toBe(false);
  });

  it("clicking the header while partially selected selects all", async () => {
    const el = await make({ selectable: true, selectedKeys: [1] });
    const events = spy(el, "selection-change");
    await toggle(el, q(el, "thead gk-checkbox") as HTMLElement);
    expect(events[0].detail.selectedKeys.map(String).sort()).toEqual(["1", "2", "3"]);
  });

  it("clicking the header when everything is selected clears the selection", async () => {
    const el = await make({ selectable: true, selectedKeys: [1, 2, 3] });
    const events = spy(el, "selection-change");
    await toggle(el, q(el, "thead gk-checkbox") as HTMLElement);
    expect(events[0].detail.selectedKeys).toEqual([]);
  });

  it("keeps selected keys that are not in the current data", async () => {
    const el = await make({ selectable: true, selectedKeys: [99] });
    const events = spy(el, "selection-change");
    await toggle(el, q(el, "thead gk-checkbox") as HTMLElement);
    expect(events[0].detail.selectedKeys).toEqual([99, 1, 2, 3]);
    expect(events[0].detail.selectedRows).toEqual(data);

    await toggle(el, q(el, "thead gk-checkbox") as HTMLElement);
    expect(events[1].detail.selectedKeys).toEqual([99]);
    expect(events[1].detail.selectedRows).toEqual([]);
  });

  it("matches keys loosely so string attribute values work", async () => {
    const el = await fixture<GkTable>(html`<gk-table selectable selected-keys='["2"]'></gk-table>`);
    el.columns = columns;
    el.data = data;
    await el.updateComplete;
    expect(qa(el, "tbody tr")[1].classList.contains("selected")).toBe(true);
  });

  it("disables select all while loading or without rows", async () => {
    const el = await make({ selectable: true, data: [] });
    expect((q(el, "thead gk-checkbox") as unknown as { disabled: boolean }).disabled).toBe(true);
    el.data = data;
    el.loading = true;
    await el.updateComplete;
    expect((q(el, "thead gk-checkbox") as unknown as { disabled: boolean }).disabled).toBe(true);
    el.loading = false;
    await el.updateComplete;
    expect((q(el, "thead gk-checkbox") as unknown as { disabled: boolean }).disabled).toBe(false);
  });

  it("spans the selection column in empty and loading states", async () => {
    const el = await make({ selectable: true, data: [] });
    expect(q(el, "td.state-cell")?.getAttribute("colspan")).toBe("4");
    el.loading = true;
    el.loadingRows = 2;
    el.data = data;
    await el.updateComplete;
    expect(qa(el, "tr.loading-row")[0].querySelectorAll("td")).toHaveLength(4);
  });

  it("uses custom aria labels", async () => {
    const el = await make({ selectable: true, selectAllLabel: "全選", selectRowLabel: "選取此列" });
    expect(q(el, "thead gk-checkbox")?.getAttribute("aria-label")).toBe("全選");
    expect(q(el, "tbody gk-checkbox")?.getAttribute("aria-label")).toBe("選取此列");
  });
});

describe("gk-table row click", () => {
  it("emits row-click with row, index and key", async () => {
    const el = await make();
    const events = spy(el, "row-click");
    qa(el, "tbody tr")[1].click();
    expect(events).toHaveLength(1);
    expect(events[0].detail).toEqual({ row: data[1], index: 1, key: 2 });
  });

  it("does not highlight a row unless highlight-current is set", async () => {
    const el = await make();
    qa(el, "tbody tr")[0].click();
    await el.updateComplete;
    expect(qa(el, "tbody tr")[0].classList.contains("current")).toBe(false);
    expect(qa(el, "tbody tr")[0].hasAttribute("tabindex")).toBe(false);
  });

  it("highlights and tracks the current row", async () => {
    const el = await make({ highlightCurrent: true });
    qa(el, "tbody tr")[2].click();
    await el.updateComplete;
    expect(el.currentKey).toBe(3);
    expect(qa(el, "tbody tr")[2].classList.contains("current")).toBe(true);
    expect(qa(el, "tbody tr")[2].getAttribute("aria-selected")).toBe("true");

    qa(el, "tbody tr")[0].click();
    await el.updateComplete;
    expect(qa(el, "tbody tr")[2].classList.contains("current")).toBe(false);
    expect(qa(el, "tbody tr")[0].classList.contains("current")).toBe(true);
  });

  it("accepts current-key as an attribute", async () => {
    const el = await fixture<GkTable>(html`<gk-table highlight-current current-key="2"></gk-table>`);
    el.columns = columns;
    el.data = data;
    await el.updateComplete;
    expect(qa(el, "tbody tr")[1].classList.contains("current")).toBe(true);
  });

  it("ignores clicks on the selection checkbox", async () => {
    const el = await make({ selectable: true });
    const events = spy(el, "row-click");
    await toggle(el, qa(el, "tbody gk-checkbox")[0]);
    expect(events).toHaveLength(0);
  });

  it("ignores clicks on interactive content inside a cell", async () => {
    const el = await fixture<GkTable>(html`<gk-table></gk-table>`);
    el.columns = [
      {
        key: "name",
        render: (row) => html`<button class="edit">Edit</button><span class="plain">${row.name}</span>`,
      },
    ];
    el.data = [
      { id: 1, name: "a" },
      { id: 2, name: "b" },
    ];
    await el.updateComplete;
    const events = spy(el, "row-click");
    (q(el, "tbody tr:nth-child(1) .edit") as HTMLElement).click();
    expect(events).toHaveLength(0);
    (q(el, "tbody tr:nth-child(2) .plain") as HTMLElement).click();
    expect(events).toHaveLength(1);
    expect(events[0].detail.index).toBe(1);
  });

  it("activates the focused row with Enter and Space when highlight-current", async () => {
    const el = await make({ highlightCurrent: true });
    const events = spy(el, "row-click");
    const row = qa(el, "tbody tr")[0];
    expect(row.getAttribute("tabindex")).toBe("0");
    row.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, composed: true }));
    row.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true, composed: true }));
    row.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true, composed: true }));
    expect(events).toHaveLength(2);
  });

  it("does not emit row-click for state rows", async () => {
    const el = await make({ data: [] });
    const events = spy(el, "row-click");
    (q(el, "tr.state-row") as HTMLElement).click();
    expect(events).toHaveLength(0);
  });

  it("marks stripe rows by index", async () => {
    const el = await make({ stripe: true });
    expect(qa(el, "tbody tr").map((r) => r.classList.contains("stripe-row"))).toEqual([
      false,
      true,
      false,
    ]);
  });
});
