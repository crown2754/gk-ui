import { afterEach, describe, expect, it, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-auto-complete.js";
import type { GkAutoComplete } from "./gk-auto-complete.js";

function cleanup() {
  document.querySelectorAll(".gk-auto-complete-list").forEach((n) => n.remove());
}

describe("gk-auto-complete", () => {
  afterEach(cleanup);

  it("defaults empty value and closed list", async () => {
    const el = await fixture<GkAutoComplete>(html`<gk-auto-complete></gk-auto-complete>`);
    expect(el.value).toBe("");
    expect(el.open).toBe(false);
  });

  it("filters options as the user types", async () => {
    const el = await fixture<GkAutoComplete>(html`<gk-auto-complete></gk-auto-complete>`);
    el.options = ["Apple", "Apricot", "Banana"];
    const input = el.shadowRoot?.querySelector("input") as HTMLInputElement;
    input.value = "ap";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await el.updateComplete;
    expect(el.open).toBe(true);
    const labels = [...document.querySelectorAll(".gk-auto-complete-list [role='option']")].map(
      (n) => n.textContent?.trim(),
    );
    expect(labels).toEqual(["Apple", "Apricot"]);
  });

  it("selects an option and emits change", async () => {
    const el = await fixture<GkAutoComplete>(html`<gk-auto-complete></gk-auto-complete>`);
    el.options = [
      { value: "apple", label: "Apple" },
      { value: "pear", label: "Pear" },
    ];
    const spy = vi.fn();
    el.addEventListener("change", spy);
    const input = el.shadowRoot?.querySelector("input") as HTMLInputElement;
    input.value = "pe";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await el.updateComplete;
    (document.querySelector(".gk-auto-complete-list [role='option']") as HTMLElement).click();
    expect(el.value).toBe("pear");
    expect((spy.mock.calls[0][0] as CustomEvent).detail).toEqual({ value: "pear" });
    expect(el.open).toBe(false);
  });

  it("does not open when disabled", async () => {
    const el = await fixture<GkAutoComplete>(
      html`<gk-auto-complete disabled></gk-auto-complete>`,
    );
    el.options = ["Apple"];
    const input = el.shadowRoot?.querySelector("input") as HTMLInputElement;
    input.dispatchEvent(new Event("focus"));
    input.value = "A";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    expect(el.open).toBe(false);
  });
});
