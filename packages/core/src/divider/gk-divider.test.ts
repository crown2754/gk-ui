import { describe, it, expect } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-divider.js";
import type { GkDivider } from "./gk-divider.js";

function lines(el: GkDivider) {
  return el.shadowRoot?.querySelectorAll('[part="line"]:not([hidden])') ?? [];
}

function label(el: GkDivider) {
  return el.shadowRoot?.querySelector('slot[part="label"]') as HTMLElement | null;
}

describe("gk-divider", () => {
  it("has expected defaults", async () => {
    const el = await fixture<GkDivider>(html`<gk-divider></gk-divider>`);
    expect(el.direction).toBe("horizontal");
    expect(el.titlePlacement).toBe("center");
    expect(el.dashed).toBe(false);
    expect(el.size).toBe("md");
  });

  it("reflects direction, title-placement, dashed and size", async () => {
    const el = await fixture<GkDivider>(html`<gk-divider></gk-divider>`);
    el.direction = "vertical";
    el.titlePlacement = "left";
    el.dashed = true;
    el.size = "lg";
    await el.updateComplete;
    expect(el.getAttribute("direction")).toBe("vertical");
    expect(el.getAttribute("title-placement")).toBe("left");
    expect(el.hasAttribute("dashed")).toBe(true);
    expect(el.getAttribute("size")).toBe("lg");
  });

  it("reads attributes", async () => {
    const el = await fixture<GkDivider>(
      html`<gk-divider direction="vertical" title-placement="right" dashed size="sm"></gk-divider>`,
    );
    expect(el.direction).toBe("vertical");
    expect(el.titlePlacement).toBe("right");
    expect(el.dashed).toBe(true);
    expect(el.size).toBe("sm");
  });

  it("renders a single line and no visible label when empty", async () => {
    const el = await fixture<GkDivider>(html`<gk-divider></gk-divider>`);
    expect(lines(el).length).toBe(1);
    expect(label(el)?.hasAttribute("hidden")).toBe(true);
  });

  it("detects label text and renders two lines", async () => {
    const el = await fixture<GkDivider>(html`<gk-divider>Section</gk-divider>`);
    await el.updateComplete;
    expect(label(el)?.hasAttribute("hidden")).toBe(false);
    expect(lines(el).length).toBe(2);
  });

  it("updates when label slot content changes", async () => {
    const el = await fixture<GkDivider>(html`<gk-divider></gk-divider>`);
    el.textContent = "Later";
    label(el)?.dispatchEvent(new Event("slotchange"));
    await el.updateComplete;
    expect(lines(el).length).toBe(2);
    el.textContent = "";
    label(el)?.dispatchEvent(new Event("slotchange"));
    await el.updateComplete;
    expect(lines(el).length).toBe(1);
  });

  it("makes the side line short for left/right placement", async () => {
    const el = await fixture<GkDivider>(
      html`<gk-divider title-placement="left">Text</gk-divider>`,
    );
    await el.updateComplete;
    let l = el.shadowRoot!.querySelectorAll('[part="line"]');
    expect(l[0].classList.contains("short")).toBe(true);
    expect(l[1].classList.contains("short")).toBe(false);
    el.titlePlacement = "right";
    await el.updateComplete;
    l = el.shadowRoot!.querySelectorAll('[part="line"]');
    expect(l[0].classList.contains("short")).toBe(false);
    expect(l[1].classList.contains("short")).toBe(true);
  });

  it("vertical ignores the label", async () => {
    const el = await fixture<GkDivider>(
      html`<gk-divider direction="vertical">Ignored</gk-divider>`,
    );
    await el.updateComplete;
    expect(lines(el).length).toBe(1);
    expect(label(el)).toBeNull();
  });

  it("sets role separator and aria-orientation for vertical only", async () => {
    const el = await fixture<GkDivider>(html`<gk-divider></gk-divider>`);
    expect(el.getAttribute("role")).toBe("separator");
    expect(el.hasAttribute("aria-orientation")).toBe(false);
    el.direction = "vertical";
    await el.updateComplete;
    expect(el.getAttribute("aria-orientation")).toBe("vertical");
    el.direction = "horizontal";
    await el.updateComplete;
    expect(el.hasAttribute("aria-orientation")).toBe(false);
  });
});
