import { afterEach, describe, expect, it, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-color-picker.js";
import type { GkColorPicker } from "./gk-color-picker.js";

function cleanup() {
  document.querySelectorAll(".gk-color-picker-panel").forEach((n) => n.remove());
}

describe("gk-color-picker", () => {
  afterEach(cleanup);

  it("defaults empty, size md, closed", async () => {
    const el = await fixture<GkColorPicker>(html`<gk-color-picker></gk-color-picker>`);
    expect(el.value).toBe("");
    expect(el.size).toBe("md");
    expect(el.open).toBe(false);
  });

  it("normalizes a hex value and rejects invalid text", async () => {
    const el = await fixture<GkColorPicker>(
      html`<gk-color-picker value="#18A058"></gk-color-picker>`,
    );
    expect(el.value).toBe("#18a058");
    el.value = "green";
    await el.updateComplete;
    expect(el.value).toBe("#18a058");
  });

  it("commits a typed hex from the panel", async () => {
    const el = await fixture<GkColorPicker>(html`<gk-color-picker></gk-color-picker>`);
    const spy = vi.fn();
    el.addEventListener("change", spy);
    (el.shadowRoot?.querySelector("[part='base']") as HTMLElement).click();
    await el.updateComplete;
    const input = document.querySelector(
      ".gk-color-picker-panel input[part='hex']",
    ) as HTMLInputElement;
    input.value = "#2080f0";
    input.dispatchEvent(new Event("change", { bubbles: true }));
    expect(el.value).toBe("#2080f0");
    expect((spy.mock.calls[0][0] as CustomEvent).detail).toEqual({ value: "#2080f0" });
  });

  it("picks a preset color", async () => {
    const el = await fixture<GkColorPicker>(html`<gk-color-picker></gk-color-picker>`);
    el.presets = ["#d03050", "#f0a020"];
    el.open = true;
    await el.updateComplete;
    const preset = document.querySelector(
      ".gk-color-picker-panel [data-preset='#d03050']",
    ) as HTMLButtonElement;
    preset.click();
    expect(el.value).toBe("#d03050");
  });

  it("does not open when disabled", async () => {
    const el = await fixture<GkColorPicker>(html`<gk-color-picker disabled></gk-color-picker>`);
    (el.shadowRoot?.querySelector("[part='base']") as HTMLElement).click();
    expect(el.open).toBe(false);
  });
});
