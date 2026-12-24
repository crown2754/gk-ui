import { afterEach, describe, expect, it, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-back-top.js";
import type { GkBackTop } from "./gk-back-top.js";

describe("gk-back-top", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.scrollTo(0, 0);
  });

  it("stays hidden below the visibility height", async () => {
    Object.defineProperty(window, "scrollY", { configurable: true, value: 100 });
    const el = await fixture<GkBackTop>(html`<gk-back-top></gk-back-top>`);
    expect(el.visibilityHeight).toBe(400);
    expect(el.visible).toBe(false);
  });

  it("shows after scrolling past visibility-height", async () => {
    Object.defineProperty(window, "scrollY", { configurable: true, value: 480 });
    const el = await fixture<GkBackTop>(html`<gk-back-top></gk-back-top>`);
    el.updateVisibility();
    await el.updateComplete;
    expect(el.visible).toBe(true);
  });

  it("scrolls to top on click and emits click", async () => {
    Object.defineProperty(window, "scrollY", { configurable: true, value: 480 });
    const el = await fixture<GkBackTop>(html`<gk-back-top></gk-back-top>`);
    el.updateVisibility();
    await el.updateComplete;
    const spy = vi.fn();
    const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    el.addEventListener("click", spy);
    (el.shadowRoot?.querySelector("[part='base']") as HTMLButtonElement).click();
    expect(scroll).toHaveBeenCalled();
    expect(spy).toHaveBeenCalled();
  });

  it("coerces visibility-height and offsets", async () => {
    const el = await fixture<GkBackTop>(
      html`<gk-back-top visibility-height="200" right="24" bottom="32"></gk-back-top>`,
    );
    expect(el.visibilityHeight).toBe(200);
    expect(el.right).toBe(24);
    expect(el.bottom).toBe(32);
  });
});
