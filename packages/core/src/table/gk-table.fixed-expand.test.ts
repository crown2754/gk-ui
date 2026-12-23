import { describe, it, expect } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-table.js";
import type { GkTable, GkTableColumn } from "./gk-table.js";

const q = (el: GkTable, sel: string) => el.shadowRoot?.querySelector(sel) as HTMLElement | null;
const qa = (el: GkTable, sel: string) =>
  Array.from(el.shadowRoot?.querySelectorAll(sel) ?? []) as HTMLElement[];

const columns: GkTableColumn[] = [
  { key: "a", title: "A", width: 100, fixed: "left" },
  { key: "b", title: "B" },
  { key: "c", title: "C", width: 80, fixed: "right" },
  { key: "d", title: "D", width: 60, fixed: "right" },
];

const data = [
  { id: 1, a: "a1", b: "b1", c: "c1", d: "d1" },
  { id: 2, a: "a2", b: "b2", c: "c2", d: "d2" },
];

async function make(attrs: Partial<GkTable> = {}, cols: GkTableColumn[] = columns) {
  const el = await fixture<GkTable>(html`<gk-table></gk-table>`);
  el.columns = cols;
  el.data = data;
  Object.assign(el, attrs);
  await el.updateComplete;
  return el;
}

/** happy-dom has no layout: give header cells widths, then re-measure. */
async function measureWith(el: GkTable, widths: Record<string, number>) {
  qa(el, "thead th").forEach((th) => {
    const id = th.dataset.fixedId;
    const w = (id && widths[id]) ?? 0;
    Object.defineProperty(th, "offsetWidth", { configurable: true, value: w });
  });
  (el as unknown as { measureLayout(): void }).measureLayout();
  await el.updateComplete;
}

function spy(el: GkTable, name: string) {
  const calls: CustomEvent[] = [];
  el.addEventListener(name, (e) => calls.push(e as CustomEvent));
  return calls;
}

describe("gk-table fixed columns", () => {
  it("marks fixed header and body cells", async () => {
    const el = await make();
    const ths = qa(el, "thead th");
    expect(ths[0].classList.contains("fixed-left")).toBe(true);
    expect(ths[1].classList.contains("fixed")).toBe(false);
    expect(ths[2].classList.contains("fixed-right")).toBe(true);
    const tds = qa(el, "tbody tr:first-child td");
    expect(tds[0].classList.contains("fixed-left")).toBe(true);
    expect(tds[3].classList.contains("fixed-right")).toBe(true);
    expect(tds[1].classList.contains("fixed")).toBe(false);
  });

  it("marks only the edge cells that cast a shadow", async () => {
    const el = await make();
    expect(qa(el, "thead th").map((t) => t.classList.contains("fixed-left-last"))).toEqual([
      true,
      false,
      false,
      false,
    ]);
    expect(qa(el, "thead th").map((t) => t.classList.contains("fixed-right-first"))).toEqual([
      false,
      false,
      true,
      false,
    ]);
  });

  it("computes cumulative left and right offsets from measured widths", async () => {
    const el = await make();
    await measureWith(el, { a: 100, c: 80, d: 60 });
    const ths = qa(el, "thead th");
    expect(ths[0].getAttribute("style")).toContain("left:0px");
    expect(ths[3].getAttribute("style")).toContain("right:0px");
    expect(ths[2].getAttribute("style")).toContain("right:60px");
    const tds = qa(el, "tbody tr:first-child td");
    expect(tds[2].getAttribute("style")).toContain("right:60px");
    expect(tds[3].getAttribute("style")).toContain("right:0px");
  });

  it("stacks several left-fixed columns", async () => {
    const cols: GkTableColumn[] = [
      { key: "a", width: 100, fixed: "left" },
      { key: "b", width: 70, fixed: "left" },
      { key: "c" },
    ];
    const el = await make({}, cols);
    await measureWith(el, { a: 100, b: 70 });
    const ths = qa(el, "thead th");
    expect(ths[0].getAttribute("style")).toContain("left:0px");
    expect(ths[1].getAttribute("style")).toContain("left:100px");
    expect(ths[1].classList.contains("fixed-left-last")).toBe(true);
    expect(ths[0].classList.contains("fixed-left-last")).toBe(false);
  });

  it("pins the selection and expand cells after left-fixed columns exist", async () => {
    const el = await make({ selectable: true, expandable: true });
    const ths = qa(el, "thead th");
    expect(ths[0].classList.contains("fixed-left")).toBe(true); // expand
    expect(ths[1].classList.contains("fixed-left")).toBe(true); // selection
    await measureWith(el, { __expand: 40, __select: 44, a: 100 });
    const after = qa(el, "thead th");
    expect(after[0].getAttribute("style")).toContain("left:0px");
    expect(after[1].getAttribute("style")).toContain("left:40px");
    expect(after[2].getAttribute("style")).toContain("left:84px");
  });

  it("does not pin selection or expand cells without fixed columns", async () => {
    const el = await make({ selectable: true, expandable: true }, [{ key: "a" }]);
    expect(qa(el, "thead th").some((t) => t.classList.contains("fixed"))).toBe(false);
  });

  it("does not pin selection when only right-fixed columns exist", async () => {
    const el = await make({ selectable: true }, [{ key: "a" }, { key: "b", fixed: "right", width: 50 }]);
    const ths = qa(el, "thead th");
    expect(ths[0].classList.contains("fixed")).toBe(false);
    expect(ths[2].classList.contains("fixed-right")).toBe(true);
  });

  it("sets has-fixed on the table and scroll-x as min-width", async () => {
    const el = await make({ scrollX: "900" });
    expect(q(el, "table")?.classList.contains("has-fixed")).toBe(true);
    expect(q(el, "table")?.getAttribute("style")).toContain("min-width:900px");
    const plain = await make({ scrollX: "" }, [{ key: "a" }]);
    expect(q(plain, "table")?.classList.contains("has-fixed")).toBe(false);
    expect(q(plain, "table")?.hasAttribute("style")).toBe(false);
  });

  it("shows edge shadows depending on the scroll position", async () => {
    const el = await make();
    const wrapper = q(el, '[part="wrapper"]') as HTMLElement;
    const setMetrics = (left: number) => {
      Object.defineProperty(wrapper, "scrollLeft", { configurable: true, value: left });
      Object.defineProperty(wrapper, "clientWidth", { configurable: true, value: 300 });
      Object.defineProperty(wrapper, "scrollWidth", { configurable: true, value: 600 });
    };

    setMetrics(0);
    wrapper.dispatchEvent(new Event("scroll"));
    await el.updateComplete;
    expect(wrapper.classList.contains("shadow-left")).toBe(false);
    expect(wrapper.classList.contains("shadow-right")).toBe(true);

    setMetrics(150);
    wrapper.dispatchEvent(new Event("scroll"));
    await el.updateComplete;
    expect(wrapper.classList.contains("shadow-left")).toBe(true);
    expect(wrapper.classList.contains("shadow-right")).toBe(true);

    setMetrics(300);
    wrapper.dispatchEvent(new Event("scroll"));
    await el.updateComplete;
    expect(wrapper.classList.contains("shadow-left")).toBe(true);
    expect(wrapper.classList.contains("shadow-right")).toBe(false);
  });

  it("applies fixed classes to loading rows too", async () => {
    const el = await make({ loading: true, loadingRows: 1 });
    const tds = qa(el, "tr.loading-row td");
    expect(tds[0].classList.contains("fixed-left")).toBe(true);
    expect(tds[3].classList.contains("fixed-right")).toBe(true);
  });
});

describe("gk-table expandable rows", () => {
  it("adds a toggle column when expandable", async () => {
    const el = await make({ expandable: true }, [{ key: "a" }, { key: "b" }]);
    expect(qa(el, "thead th")).toHaveLength(3);
    const btns = qa(el, "tbody .expand-button");
    expect(btns).toHaveLength(2);
    expect(btns[0].getAttribute("aria-expanded")).toBe("false");
    expect(qa(el, "tr.expand-row")).toHaveLength(0);
  });

  it("has no toggle column by default", async () => {
    const el = await make({}, [{ key: "a" }]);
    expect(qa(el, ".expand-button")).toHaveLength(0);
  });

  it("expands and collapses a row and emits expand-change", async () => {
    const el = await make({ expandable: true }, [{ key: "a" }]);
    const events = spy(el, "expand-change");

    (qa(el, "tbody .expand-button")[1] as HTMLElement).click();
    await el.updateComplete;
    expect(events[0].detail).toMatchObject({ expandedKeys: [2], key: 2, index: 1, expanded: true });
    expect(events[0].detail.row).toEqual(data[1]);
    expect(el.expandedKeys).toEqual([2]);
    expect(qa(el, "tr.expand-row")).toHaveLength(1);
    expect(q(el, "tr.expand-row")?.dataset.expandFor).toBe("2");
    expect(qa(el, "tbody .expand-button")[1].getAttribute("aria-expanded")).toBe("true");
    expect(qa(el, "tbody tr")[1].classList.contains("expanded")).toBe(true);
    // the expanded row sits directly under its data row
    expect(qa(el, "tbody tr")[2].classList.contains("expand-row")).toBe(true);

    (qa(el, "tbody .expand-button")[1] as HTMLElement).click();
    await el.updateComplete;
    expect(events[1].detail).toMatchObject({ expandedKeys: [], expanded: false });
    expect(qa(el, "tr.expand-row")).toHaveLength(0);
  });

  it("spans all columns including selection and expand cells", async () => {
    const el = await make({ expandable: true, selectable: true, expandedKeys: [1] }, [
      { key: "a" },
      { key: "b" },
    ]);
    expect(q(el, "tr.expand-row td")?.getAttribute("colspan")).toBe("4");
  });

  it("exposes a per-row slot and falls back to expandRender", async () => {
    const el = await make(
      {
        expandable: true,
        expandedKeys: [1, 2],
        expandRender: (row) => html`<em>${String(row.a)} details</em>`,
      },
      [{ key: "a" }],
    );
    expect(q(el, 'slot[name="expand-1"]')).toBeTruthy();
    expect(q(el, 'slot[name="expand-2"]')).toBeTruthy();
    expect(q(el, 'slot[name="expand-1"] em')?.textContent).toBe("a1 details");
  });

  it("matches expanded keys loosely so attribute strings work", async () => {
    const el = await fixture<GkTable>(html`<gk-table expandable expanded-keys='["2"]'></gk-table>`);
    el.columns = [{ key: "a" }];
    el.data = data;
    await el.updateComplete;
    expect(q(el, "tr.expand-row")?.dataset.expandFor).toBe("2");
  });

  it("keeps several rows open at once", async () => {
    const el = await make({ expandable: true }, [{ key: "a" }]);
    (qa(el, "tbody .expand-button")[0] as HTMLElement).click();
    await el.updateComplete;
    (qa(el, "tbody .expand-button")[1] as HTMLElement).click();
    await el.updateComplete;
    expect(el.expandedKeys).toEqual([1, 2]);
    expect(qa(el, "tr.expand-row")).toHaveLength(2);
  });

  it("does not emit row-click when toggling and does not stripe expanded rows", async () => {
    const el = await make({ expandable: true, stripe: true }, [{ key: "a" }]);
    const clicks = spy(el, "row-click");
    (qa(el, "tbody .expand-button")[0] as HTMLElement).click();
    await el.updateComplete;
    expect(clicks).toHaveLength(0);
    expect(qa(el, "tr.data-row").map((r) => r.classList.contains("stripe-row"))).toEqual([false, true]);
  });

  it("uses the custom expand-label as aria-label", async () => {
    const el = await make({ expandable: true, expandLabel: "展開" }, [{ key: "a" }]);
    expect(q(el, "tbody .expand-button")?.getAttribute("aria-label")).toBe("展開");
    expect(q(el, "thead th")?.getAttribute("aria-label")).toBe("展開");
  });

  it("spans the expand column in empty and loading states", async () => {
    const el = await make({ expandable: true, data: [] }, [{ key: "a" }]);
    expect(q(el, "td.state-cell")?.getAttribute("colspan")).toBe("2");
    el.data = data;
    el.loading = true;
    el.loadingRows = 1;
    await el.updateComplete;
    expect(qa(el, "tr.loading-row td")).toHaveLength(2);
  });
});
