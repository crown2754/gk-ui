import { describe, it, expect } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-space.js";
import { GkSpace, resolveSpaceGap } from "./gk-space.js";

function base(el: GkSpace) {
  return el.shadowRoot!.querySelector('[part="base"]') as HTMLElement;
}

describe("gk-space", () => {
  it("has expected defaults", async () => {
    const el = await fixture<GkSpace>(html`<gk-space></gk-space>`);
    expect(el.direction).toBe("horizontal");
    expect(el.size).toBe("md");
    expect(el.align).toBeUndefined();
    expect(el.wrap).toBe(false);
    expect(el.fill).toBe(false);
    expect(el.divider).toBe(false);
    expect(el.gap).toBe(12);
  });

  it("renders a base container with a default slot", async () => {
    const el = await fixture<GkSpace>(
      html`<gk-space><span>A</span><span>B</span></gk-space>`,
    );
    const slot = base(el).querySelector("slot") as HTMLSlotElement;
    expect(slot).not.toBeNull();
    expect(slot.hasAttribute("name")).toBe(false);
  });

  it("reflects direction, wrap, fill, divider and align", async () => {
    const el = await fixture<GkSpace>(html`<gk-space></gk-space>`);
    el.direction = "vertical";
    el.wrap = true;
    el.fill = true;
    el.divider = true;
    el.align = "baseline";
    await el.updateComplete;
    expect(el.getAttribute("direction")).toBe("vertical");
    expect(el.hasAttribute("wrap")).toBe(true);
    expect(el.hasAttribute("fill")).toBe(true);
    expect(el.hasAttribute("divider")).toBe(true);
    expect(el.getAttribute("align")).toBe("baseline");
  });

  it("reads attributes", async () => {
    const el = await fixture<GkSpace>(
      html`<gk-space direction="vertical" size="lg" align="end" wrap fill divider></gk-space>`,
    );
    expect(el.direction).toBe("vertical");
    expect(el.size).toBe("lg");
    expect(el.align).toBe("end");
    expect(el.wrap).toBe(true);
    expect(el.fill).toBe(true);
    expect(el.divider).toBe(true);
  });

  it("maps named sizes to 8 / 12 / 16 and leaves --_gap to CSS", async () => {
    const el = await fixture<GkSpace>(html`<gk-space size="sm"></gk-space>`);
    expect(el.gap).toBe(8);
    expect(base(el).getAttribute("style")).toBeNull();
    el.size = "md";
    await el.updateComplete;
    expect(el.gap).toBe(12);
    expect(base(el).getAttribute("style")).toBeNull();
    el.size = "lg";
    await el.updateComplete;
    expect(el.gap).toBe(16);
    expect(base(el).getAttribute("style")).toBeNull();
    expect(el.getAttribute("size")).toBe("lg");
  });

  it("applies a numeric size inline as --_gap in px", async () => {
    const el = await fixture<GkSpace>(html`<gk-space></gk-space>`);
    el.size = 24;
    await el.updateComplete;
    expect(el.gap).toBe(24);
    expect(base(el).getAttribute("style")).toContain("--_gap:24px");
  });

  it("applies a numeric string size (attribute) inline as --_gap in px", async () => {
    const el = await fixture<GkSpace>(html`<gk-space size="20"></gk-space>`);
    expect(el.gap).toBe(20);
    expect(base(el).getAttribute("style")).toContain("--_gap:20px");
  });

  it("allows a zero gap", async () => {
    const el = await fixture<GkSpace>(html`<gk-space size="0"></gk-space>`);
    expect(el.gap).toBe(0);
    expect(base(el).getAttribute("style")).toContain("--_gap:0px");
  });

  it("clamps negative sizes to 0 and falls back to md for junk", async () => {
    expect(resolveSpaceGap(-5)).toBe(0);
    expect(resolveSpaceGap("-3")).toBe(0);
    expect(resolveSpaceGap("huge")).toBe(12);
    expect(resolveSpaceGap(undefined)).toBe(12);
    expect(resolveSpaceGap(NaN)).toBe(12);
    const el = await fixture<GkSpace>(html`<gk-space size="huge"></gk-space>`);
    expect(el.gap).toBe(12);
    expect(base(el).getAttribute("style")).toBeNull();
  });

  it("switches back from numeric to named size", async () => {
    const el = await fixture<GkSpace>(html`<gk-space size="30"></gk-space>`);
    expect(base(el).getAttribute("style")).toContain("30px");
    el.size = "sm";
    await el.updateComplete;
    expect(base(el).getAttribute("style")).toBeNull();
  });

  it("removes align attribute when cleared", async () => {
    const el = await fixture<GkSpace>(html`<gk-space align="center"></gk-space>`);
    expect(el.align).toBe("center");
    el.align = undefined;
    await el.updateComplete;
    expect(el.hasAttribute("align")).toBe(false);
  });

  it("accepts all align values", async () => {
    const el = await fixture<GkSpace>(html`<gk-space></gk-space>`);
    for (const align of ["start", "center", "end", "baseline", "stretch"] as const) {
      el.align = align;
      await el.updateComplete;
      expect(el.getAttribute("align")).toBe(align);
    }
  });

  it("keeps slotted children in the light DOM in order", async () => {
    const el = await fixture<GkSpace>(
      html`<gk-space><i>1</i><b>2</b><u>3</u></gk-space>`,
    );
    expect(Array.from(el.children).map((c) => c.tagName)).toEqual(["I", "B", "U"]);
  });

  it("does not set any role or aria attributes", async () => {
    const el = await fixture<GkSpace>(html`<gk-space><span>A</span></gk-space>`);
    await el.updateComplete;
    expect(el.hasAttribute("role")).toBe(false);
    expect(Array.from(el.attributes).some((a) => a.name.startsWith("aria-"))).toBe(false);
  });

  it("ships divider and wrap rules in its stylesheet", () => {
    const css = GkSpace.styles.toString();
    expect(css).toContain(":host([divider])");
    expect(css).toContain(":host([wrap])");
    expect(css).toContain("flex-wrap: wrap");
  });
});
