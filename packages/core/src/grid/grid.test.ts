import { describe, it, expect, afterEach } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-row.js";
import "./gk-col.js";
import type { GkRow } from "./gk-row.js";
import type { GkCol } from "./gk-col.js";
import { GkRow as GkRowClass } from "./gk-row.js";
import { GkCol as GkColClass } from "./gk-col.js";
import { clampGridSpan, spanToPercent, toGridNumber } from "./grid-utils.js";

type Listener = () => void;

class FakeMql {
  matches: boolean;
  listeners = new Set<Listener>();
  constructor(
    private min: number,
    width: number,
  ) {
    this.matches = width >= min;
  }
  update(width: number) {
    const next = width >= this.min;
    if (next === this.matches) return;
    this.matches = next;
    this.listeners.forEach((l) => l());
  }
  addEventListener(_t: string, cb: Listener) {
    this.listeners.add(cb);
  }
  removeEventListener(_t: string, cb: Listener) {
    this.listeners.delete(cb);
  }
}

const original = window.matchMedia;

function stubMatchMedia(initialWidth: number) {
  const lists: FakeMql[] = [];
  let width = initialWidth;
  window.matchMedia = ((query: string) => {
    const min = Number(/min-width:\s*(\d+)px/.exec(query)![1]);
    const mql = new FakeMql(min, width);
    lists.push(mql);
    return mql;
  }) as unknown as typeof window.matchMedia;
  return {
    lists,
    setWidth(w: number) {
      width = w;
      lists.forEach((l) => l.update(w));
    },
    listenerCount: () => lists.reduce((n, l) => n + l.listeners.size, 0),
  };
}

afterEach(() => {
  window.matchMedia = original;
});

const cssVar = (el: HTMLElement, name: string) => el.style.getPropertyValue(name);

describe("gk-col", () => {
  it("has expected defaults", async () => {
    const el = await fixture<GkCol>(html`<gk-col></gk-col>`);
    expect(el.span).toBe(24);
    expect(el.offset).toBe(0);
    expect(el.order).toBe(0);
    expect(el.xs).toBeUndefined();
    expect(el.xl).toBeUndefined();
    expect(el.effectiveSpan).toBe(24);
    expect(cssVar(el, "--_gk-col-span")).toBe("24");
  });

  it("reads span, offset and order attributes", async () => {
    const el = await fixture<GkCol>(
      html`<gk-col span="8" offset="4" order="2"></gk-col>`,
    );
    expect(el.span).toBe(8);
    expect(cssVar(el, "--_gk-col-span")).toBe("8");
    expect(cssVar(el, "--_gk-col-offset")).toBe("4");
    expect(cssVar(el, "--_gk-col-order")).toBe("2");
  });

  it("coerces string property values", async () => {
    const el = await fixture<GkCol>(html`<gk-col></gk-col>`);
    (el as unknown as { span: unknown }).span = "6";
    (el as unknown as { offset: unknown }).offset = "3";
    (el as unknown as { order: unknown }).order = "-1";
    await el.updateComplete;
    expect(el.effectiveSpan).toBe(6);
    expect(cssVar(el, "--_gk-col-span")).toBe("6");
    expect(cssVar(el, "--_gk-col-offset")).toBe("3");
    expect(cssVar(el, "--_gk-col-order")).toBe("-1");
  });

  it("clamps span and offset to 0-24", async () => {
    const el = await fixture<GkCol>(html`<gk-col span="30" offset="-2"></gk-col>`);
    expect(cssVar(el, "--_gk-col-span")).toBe("24");
    expect(cssVar(el, "--_gk-col-offset")).toBe("0");
    el.span = -4;
    el.offset = 99;
    await el.updateComplete;
    expect(cssVar(el, "--_gk-col-span")).toBe("0");
    expect(cssVar(el, "--_gk-col-offset")).toBe("24");
  });

  it("falls back to 24 / 0 for invalid values", async () => {
    const el = await fixture<GkCol>(html`<gk-col></gk-col>`);
    (el as unknown as { span: unknown }).span = "abc";
    (el as unknown as { offset: unknown }).offset = "";
    (el as unknown as { order: unknown }).order = "x";
    await el.updateComplete;
    expect(el.effectiveSpan).toBe(24);
    expect(el.effectiveOffset).toBe(0);
    expect(el.effectiveOrder).toBe(0);
  });

  it("hides the column when span is 0 and shows it again", async () => {
    const el = await fixture<GkCol>(html`<gk-col span="0"></gk-col>`);
    expect(el.hasAttribute("data-gk-hidden")).toBe(true);
    el.span = 12;
    await el.updateComplete;
    expect(el.hasAttribute("data-gk-hidden")).toBe(false);
  });

  it("renders a default slot", async () => {
    const el = await fixture<GkCol>(html`<gk-col><span>x</span></gk-col>`);
    expect(el.shadowRoot!.querySelector("slot")).not.toBeNull();
  });

  it("works without matchMedia", async () => {
    (window as unknown as { matchMedia: unknown }).matchMedia = undefined;
    const el = await fixture<GkCol>(html`<gk-col span="10" md="4"></gk-col>`);
    expect(el.effectiveSpan).toBe(10);
  });

  it("resolves the largest matching breakpoint (mobile first)", async () => {
    const mm = stubMatchMedia(1000);
    const el = await fixture<GkCol>(
      html`<gk-col span="24" xs="24" sm="12" md="8" lg="6" xl="4"></gk-col>`,
    );
    // width 1000 -> xs, sm, md, lg match; xl (1200) does not
    expect(el.effectiveSpan).toBe(6);
    expect(cssVar(el, "--_gk-col-span")).toBe("6");

    mm.setWidth(1300);
    await el.updateComplete;
    expect(cssVar(el, "--_gk-col-span")).toBe("4");

    mm.setWidth(800);
    await el.updateComplete;
    expect(cssVar(el, "--_gk-col-span")).toBe("8");

    mm.setWidth(600);
    await el.updateComplete;
    expect(cssVar(el, "--_gk-col-span")).toBe("12");

    mm.setWidth(400);
    await el.updateComplete;
    expect(cssVar(el, "--_gk-col-span")).toBe("24");
  });

  it("falls back to span when no defined breakpoint matches", async () => {
    stubMatchMedia(300);
    const el = await fixture<GkCol>(html`<gk-col span="10" md="4" lg="2"></gk-col>`);
    expect(el.effectiveSpan).toBe(10);
  });

  it("skips undefined breakpoints and carries smaller ones up", async () => {
    stubMatchMedia(1500);
    const el = await fixture<GkCol>(html`<gk-col span="24" sm="12"></gk-col>`);
    expect(el.effectiveSpan).toBe(12);
  });

  it("applies a responsive span of 0 (hidden)", async () => {
    const mm = stubMatchMedia(1000);
    const el = await fixture<GkCol>(html`<gk-col span="12" xs="0" sm="12"></gk-col>`);
    expect(el.hasAttribute("data-gk-hidden")).toBe(false);
    mm.setWidth(300);
    await el.updateComplete;
    expect(el.hasAttribute("data-gk-hidden")).toBe(true);
  });

  it("coerces string responsive values", async () => {
    stubMatchMedia(1000);
    const el = await fixture<GkCol>(html`<gk-col></gk-col>`);
    (el as unknown as { lg: unknown }).lg = "5";
    await el.updateComplete;
    expect(el.effectiveSpan).toBe(5);
  });

  it("only subscribes to media queries while responsive props are set", async () => {
    const mm = stubMatchMedia(1000);
    const el = await fixture<GkCol>(html`<gk-col span="6"></gk-col>`);
    expect(mm.listenerCount()).toBe(0);
    el.md = 3;
    await el.updateComplete;
    expect(mm.listenerCount()).toBe(5);
    expect(el.effectiveSpan).toBe(3);
    el.md = undefined;
    await el.updateComplete;
    expect(mm.listenerCount()).toBe(0);
    expect(el.effectiveSpan).toBe(6);
  });

  it("cleans up listeners on disconnect and resubscribes on reconnect", async () => {
    const mm = stubMatchMedia(1000);
    const el = await fixture<GkCol>(html`<gk-col md="4"></gk-col>`);
    expect(mm.listenerCount()).toBe(5);
    const parent = el.parentElement!;
    el.remove();
    expect(mm.listenerCount()).toBe(0);
    parent.appendChild(el);
    expect(mm.listenerCount()).toBe(5);
  });

  it("supports legacy addListener / removeListener media lists", async () => {
    const added: Listener[] = [];
    const removed: Listener[] = [];
    window.matchMedia = ((q: string) => ({
      matches: Number(/(\d+)px/.exec(q)![1]) <= 800,
      addListener: (cb: Listener) => added.push(cb),
      removeListener: (cb: Listener) => removed.push(cb),
    })) as unknown as typeof window.matchMedia;
    const el = await fixture<GkCol>(html`<gk-col span="24" lg="3" md="9"></gk-col>`);
    expect(el.effectiveSpan).toBe(9);
    expect(added.length).toBe(5);
    el.remove();
    expect(removed.length).toBe(5);
  });
});

describe("gk-row", () => {
  it("has expected defaults", async () => {
    const el = await fixture<GkRow>(html`<gk-row></gk-row>`);
    expect(el.gutter).toBe(0);
    expect(el.justify).toBe("start");
    expect(el.align).toBe("top");
    expect(el.nowrap).toBe(false);
    expect(cssVar(el, "--gk-row-gutter")).toBe("0px");
  });

  it("exposes the gutter as --gk-row-gutter and updates it", async () => {
    const el = await fixture<GkRow>(html`<gk-row gutter="16"></gk-row>`);
    expect(el.gutter).toBe(16);
    expect(cssVar(el, "--gk-row-gutter")).toBe("16px");
    el.gutter = 24;
    await el.updateComplete;
    expect(cssVar(el, "--gk-row-gutter")).toBe("24px");
  });

  it("coerces string and invalid gutters", async () => {
    const el = await fixture<GkRow>(html`<gk-row></gk-row>`);
    (el as unknown as { gutter: unknown }).gutter = "12";
    await el.updateComplete;
    expect(cssVar(el, "--gk-row-gutter")).toBe("12px");
    el.gutter = -5;
    await el.updateComplete;
    expect(cssVar(el, "--gk-row-gutter")).toBe("0px");
    (el as unknown as { gutter: unknown }).gutter = "oops";
    await el.updateComplete;
    expect(cssVar(el, "--gk-row-gutter")).toBe("0px");
  });

  it("reflects justify, align and nowrap", async () => {
    const el = await fixture<GkRow>(html`<gk-row></gk-row>`);
    el.justify = "space-between";
    el.align = "middle";
    el.nowrap = true;
    await el.updateComplete;
    expect(el.getAttribute("justify")).toBe("space-between");
    expect(el.getAttribute("align")).toBe("middle");
    expect(el.hasAttribute("nowrap")).toBe(true);
  });

  it("reads justify / align / nowrap attributes", async () => {
    const el = await fixture<GkRow>(
      html`<gk-row justify="space-evenly" align="stretch" nowrap></gk-row>`,
    );
    expect(el.justify).toBe("space-evenly");
    expect(el.align).toBe("stretch");
    expect(el.nowrap).toBe(true);
  });

  it("wraps by default and removes nowrap when disabled", async () => {
    const el = await fixture<GkRow>(html`<gk-row nowrap></gk-row>`);
    el.nowrap = false;
    await el.updateComplete;
    expect(el.hasAttribute("nowrap")).toBe(false);
    expect(GkRowClass.styles.toString()).toContain("flex-flow: row wrap");
    expect(GkRowClass.styles.toString()).toContain(":host([nowrap])");
  });

  it("styles cover every justify and align value", () => {
    const css = GkRowClass.styles.toString();
    for (const j of ["start", "center", "end", "space-between", "space-around", "space-evenly"]) {
      expect(css).toContain(`:host([justify="${j}"])`);
    }
    for (const a of ["top", "middle", "bottom", "stretch"]) {
      expect(css).toContain(`:host([align="${a}"])`);
    }
  });

  it("cancels the half-gutter padding with a negative margin", () => {
    const row = GkRowClass.styles.toString();
    const col = GkColClass.styles.toString();
    expect(row).toMatch(/margin-inline:\s*calc\(var\(--gk-row-gutter, 0px\) \/ -2\)/);
    expect(col).toMatch(/padding-inline:\s*calc\(var\(--gk-row-gutter, 0px\) \/ 2\)/);
  });

  it("makes 24 spans add up to exactly one row", async () => {
    const el = await fixture<GkRow>(html`
      <gk-row gutter="20">
        <gk-col span="6"></gk-col>
        <gk-col span="6"></gk-col>
        <gk-col span="12"></gk-col>
      </gk-row>
    `);
    const cols = Array.from(el.querySelectorAll("gk-col")) as GkCol[];
    await Promise.all(cols.map((c) => c.updateComplete));
    const total = cols.reduce(
      (sum, c) => sum + spanToPercent(Number(cssVar(c, "--_gk-col-span"))),
      0,
    );
    expect(total).toBe(100);
    expect(cssVar(el, "--gk-row-gutter")).toBe("20px");
  });

  it("nested spans + offset never exceed one row", async () => {
    const el = await fixture<GkRow>(html`
      <gk-row>
        <gk-col span="8" offset="4"></gk-col>
        <gk-col span="8"></gk-col>
        <gk-col span="4"></gk-col>
      </gk-row>
    `);
    const cols = Array.from(el.querySelectorAll("gk-col")) as GkCol[];
    await Promise.all(cols.map((c) => c.updateComplete));
    const used = cols.reduce((n, c) => n + c.effectiveSpan + c.effectiveOffset, 0);
    expect(used).toBe(24);
  });
});

describe("grid utils", () => {
  it("converts spans to percentages", () => {
    expect(spanToPercent(24)).toBe(100);
    expect(spanToPercent(12)).toBe(50);
    expect(spanToPercent(6)).toBe(25);
    expect(spanToPercent(0)).toBe(0);
    expect(spanToPercent(30)).toBe(100);
  });

  it("clamps and coerces", () => {
    expect(clampGridSpan(-1)).toBe(0);
    expect(clampGridSpan(25)).toBe(24);
    expect(toGridNumber("8")).toBe(8);
    expect(toGridNumber(" ")).toBeUndefined();
    expect(toGridNumber(null)).toBeUndefined();
    expect(toGridNumber(NaN)).toBeUndefined();
  });
});
