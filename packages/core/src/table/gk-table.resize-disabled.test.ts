import { describe, it, expect } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-table.js";
import type { GkTable, GkTableColumn } from "./gk-table.js";

const q = (el: GkTable, sel: string) => el.shadowRoot?.querySelector(sel) as HTMLElement | null;
const qa = (el: GkTable, sel: string) =>
  Array.from(el.shadowRoot?.querySelectorAll(sel) ?? []) as HTMLElement[];

const data = [
  { id: 1, name: "Ada", locked: false },
  { id: 2, name: "Linus", locked: true },
  { id: 3, name: "Grace", locked: false },
];

function spy(el: GkTable, name: string) {
  const calls: CustomEvent[] = [];
  el.addEventListener(name, (e) => calls.push(e as CustomEvent));
  return calls;
}

async function toggle(el: GkTable, box: HTMLElement) {
  box.click();
  await el.updateComplete;
}

describe("gk-table disabled rows (isRowSelectable)", () => {
  async function make(attrs: Partial<GkTable> = {}) {
    const el = await fixture<GkTable>(html`<gk-table selectable></gk-table>`);
    el.columns = [{ key: "name" }];
    el.data = data;
    el.isRowSelectable = (row) => !row.locked;
    Object.assign(el, attrs);
    await el.updateComplete;
    return el;
  }

  it("disables the checkbox of rows that cannot be selected", async () => {
    const el = await make();
    const boxes = qa(el, "tbody gk-checkbox") as unknown as { disabled: boolean }[];
    expect(boxes.map((b) => b.disabled)).toEqual([false, true, false]);
  });

  it("does not select a disabled row, even when its checkbox is toggled", async () => {
    const el = await make();
    const events = spy(el, "selection-change");
    const box = qa(el, "tbody gk-checkbox")[1] as unknown as { checked: boolean; toggle?: () => void };
    // Simulate a forced change event as if the checkbox had toggled.
    box.checked = true;
    qa(el, "tbody gk-checkbox")[1].dispatchEvent(
      new CustomEvent("change", { detail: { checked: true }, bubbles: true, composed: true }),
    );
    await el.updateComplete;
    expect(events).toHaveLength(0);
    expect(el.selectedKeys).toEqual([]);
  });

  it("select all only selects selectable rows", async () => {
    const el = await make();
    const events = spy(el, "selection-change");
    await toggle(el, q(el, "thead gk-checkbox") as HTMLElement);
    expect(events[0].detail.selectedKeys).toEqual([1, 3]);
    expect(events[0].detail.selectedRows.map((r: { id: number }) => r.id)).toEqual([1, 3]);
    const header = q(el, "thead gk-checkbox") as unknown as { checked: boolean; indeterminate: boolean };
    expect(header.checked).toBe(true);
    expect(header.indeterminate).toBe(false);
  });

  it("clearing select all keeps a pre-selected disabled row", async () => {
    const el = await make({ selectedKeys: [2, 1, 3] });
    const events = spy(el, "selection-change");
    const header = q(el, "thead gk-checkbox") as unknown as { checked: boolean };
    expect(header.checked).toBe(true); // all selectable rows are selected
    await toggle(el, q(el, "thead gk-checkbox") as HTMLElement);
    expect(events[0].detail.selectedKeys).toEqual([2]);
  });

  it("is indeterminate when only some selectable rows are selected", async () => {
    const el = await make({ selectedKeys: [1] });
    const header = q(el, "thead gk-checkbox") as unknown as { checked: boolean; indeterminate: boolean };
    expect(header.indeterminate).toBe(true);
    expect(header.checked).toBe(false);
  });

  it("disables select all when no row can be selected", async () => {
    const el = await make({ isRowSelectable: () => false });
    expect((q(el, "thead gk-checkbox") as unknown as { disabled: boolean }).disabled).toBe(true);
  });

  it("works without isRowSelectable", async () => {
    const el = await make({ isRowSelectable: undefined });
    const boxes = qa(el, "tbody gk-checkbox") as unknown as { disabled: boolean }[];
    expect(boxes.every((b) => !b.disabled)).toBe(true);
  });
});

describe("gk-table resizable columns", () => {
  const columns: GkTableColumn[] = [
    { key: "name", title: "Name", width: 120, resizable: true },
    { key: "city", title: "City", width: 160, minWidth: 100, resizable: true },
    { key: "age", title: "Age" },
  ];

  async function make() {
    const el = await fixture<GkTable>(html`<gk-table></gk-table>`);
    el.columns = columns;
    el.data = data;
    await el.updateComplete;
    // happy-dom has no layout; give the header cells widths.
    const widths: Record<string, number> = { name: 120, city: 160, age: 90 };
    qa(el, "thead th").forEach((th) =>
      Object.defineProperty(th, "offsetWidth", {
        configurable: true,
        value: widths[th.dataset.colKey as string],
      }),
    );
    return el;
  }

  const pointer = (type: string, x: number) => {
    const e = new MouseEvent(type, { clientX: x, bubbles: true, composed: true, cancelable: true });
    Object.defineProperty(e, "pointerId", { value: 1 });
    return e;
  };

  it("renders a handle only on resizable columns and a fixed table layout hook", async () => {
    const el = await make();
    expect(qa(el, ".resize-handle")).toHaveLength(2);
    expect(qa(el, "thead th")[2].querySelector(".resize-handle")).toBeNull();
    expect(q(el, "table")?.classList.contains("has-resizable")).toBe(true);
    const handle = qa(el, ".resize-handle")[0];
    expect(handle.getAttribute("role")).toBe("separator");
    expect(handle.getAttribute("aria-label")).toBe("Resize column: Name");
    expect(handle.getAttribute("tabindex")).toBe("0");
  });

  it("has no handles or layout hook by default", async () => {
    const el = await fixture<GkTable>(html`<gk-table></gk-table>`);
    el.columns = [{ key: "name" }];
    await el.updateComplete;
    expect(qa(el, ".resize-handle")).toHaveLength(0);
    expect(q(el, "table")?.classList.contains("has-resizable")).toBe(false);
  });

  it("drags to change the width, freezes other columns, and emits column-resize", async () => {
    const el = await make();
    const events = spy(el, "column-resize");
    const handle = qa(el, ".resize-handle")[0];

    handle.dispatchEvent(pointer("pointerdown", 100));
    handle.dispatchEvent(pointer("pointermove", 150));
    await el.updateComplete;
    expect(qa(el, "thead th")[0].getAttribute("style")).toContain("width:170px");
    // the other columns were frozen at their rendered widths
    expect(qa(el, "thead th")[1].getAttribute("style")).toContain("width:160px");
    expect(qa(el, "thead th")[2].getAttribute("style")).toContain("width:90px");
    expect(events).toHaveLength(0); // only on release

    handle.dispatchEvent(pointer("pointerup", 150));
    expect(events).toHaveLength(1);
    expect(events[0].detail).toEqual({ key: "name", width: 170 });
    await el.updateComplete;
    expect(qa(el, ".resize-handle")[0].getAttribute("aria-valuenow")).toBe("170");
  });

  it("does not shrink below minWidth (default 48)", async () => {
    const el = await make();
    const handles = qa(el, ".resize-handle");
    handles[1].dispatchEvent(pointer("pointerdown", 300));
    handles[1].dispatchEvent(pointer("pointermove", 0));
    handles[1].dispatchEvent(pointer("pointerup", 0));
    await el.updateComplete;
    expect(qa(el, "thead th")[1].getAttribute("style")).toContain("width:100px");

    handles[0].dispatchEvent(pointer("pointerdown", 300));
    handles[0].dispatchEvent(pointer("pointermove", 0));
    handles[0].dispatchEvent(pointer("pointerup", 0));
    await el.updateComplete;
    expect(qa(el, "thead th")[0].getAttribute("style")).toContain("width:48px");
  });

  it("resizes with the keyboard (10px, Shift 40px)", async () => {
    const el = await make();
    const events = spy(el, "column-resize");
    const handle = qa(el, ".resize-handle")[0];
    handle.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, composed: true }));
    await el.updateComplete;
    expect(events[0].detail).toEqual({ key: "name", width: 130 });
    qa(el, ".resize-handle")[0].dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowLeft", shiftKey: true, bubbles: true, composed: true }),
    );
    await el.updateComplete;
    expect(events[1].detail).toEqual({ key: "name", width: 90 });
    qa(el, ".resize-handle")[0].dispatchEvent(
      new KeyboardEvent("keydown", { key: "a", bubbles: true, composed: true }),
    );
    expect(events).toHaveLength(2);
  });

  it("does not trigger sorting or row events when using the handle", async () => {
    const el = await fixture<GkTable>(html`<gk-table></gk-table>`);
    el.columns = [{ key: "name", title: "Name", sortable: true, resizable: true }];
    el.data = data;
    await el.updateComplete;
    const sorts = spy(el, "sort-change");
    qa(el, ".resize-handle")[0].click();
    expect(sorts).toHaveLength(0);
  });
});
