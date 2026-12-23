import { afterEach, describe, expect, it, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-time-picker.js";
import type { GkTimePicker } from "./gk-time-picker.js";

function cleanup() {
  document.querySelectorAll(".gk-time-picker-panel").forEach((n) => n.remove());
}

describe("gk-time-picker", () => {
  afterEach(cleanup);

  it("defaults empty, size md, closed, format HH:mm:ss", async () => {
    const el = await fixture<GkTimePicker>(html`<gk-time-picker></gk-time-picker>`);
    expect(el.value).toBe("");
    expect(el.size).toBe("md");
    expect(el.open).toBe(false);
    expect(el.format).toBe("HH:mm:ss");
  });

  it("shows a valid value and ignores an invalid one", async () => {
    const el = await fixture<GkTimePicker>(
      html`<gk-time-picker value="08:30:00"></gk-time-picker>`,
    );
    expect(el.shadowRoot?.querySelector("[part='input']")?.textContent).toContain("08:30:00");
    el.value = "99:00:00";
    await el.updateComplete;
    expect(el.value).toBe("08:30:00");
  });

  it("opens the panel and commits a picked time", async () => {
    const el = await fixture<GkTimePicker>(html`<gk-time-picker></gk-time-picker>`);
    const spy = vi.fn();
    el.addEventListener("change", spy);
    (el.shadowRoot?.querySelector("[part='base']") as HTMLElement).click();
    await el.updateComplete;
    expect(el.open).toBe(true);
    const hour = document.querySelector(
      ".gk-time-picker-panel [data-unit='hour'][data-value='9']",
    ) as HTMLButtonElement;
    hour.click();
    const minute = document.querySelector(
      ".gk-time-picker-panel [data-unit='minute'][data-value='15']",
    ) as HTMLButtonElement;
    minute.click();
    const second = document.querySelector(
      ".gk-time-picker-panel [data-unit='second'][data-value='0']",
    ) as HTMLButtonElement;
    second.click();
    expect(el.value).toBe("09:15:00");
    expect(spy).toHaveBeenCalled();
    expect((spy.mock.calls.at(-1)?.[0] as CustomEvent).detail).toEqual({
      value: "09:15:00",
    });
  });

  it("uses HH:mm when format omits seconds", async () => {
    const el = await fixture<GkTimePicker>(
      html`<gk-time-picker format="HH:mm" value="08:30"></gk-time-picker>`,
    );
    expect(el.value).toBe("08:30");
    el.open = true;
    await el.updateComplete;
    expect(document.querySelector(".gk-time-picker-panel [data-unit='second']")).toBeNull();
  });

  it("clears the value", async () => {
    const el = await fixture<GkTimePicker>(
      html`<gk-time-picker clearable value="08:30:00"></gk-time-picker>`,
    );
    const spy = vi.fn();
    el.addEventListener("change", spy);
    (el.shadowRoot?.querySelector("[part='clear']") as HTMLButtonElement).click();
    expect(el.value).toBe("");
    expect((spy.mock.calls[0][0] as CustomEvent).detail).toEqual({ value: "" });
  });

  it("does not open when disabled", async () => {
    const el = await fixture<GkTimePicker>(html`<gk-time-picker disabled></gk-time-picker>`);
    (el.shadowRoot?.querySelector("[part='base']") as HTMLElement).click();
    expect(el.open).toBe(false);
  });
});
