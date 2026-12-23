import { describe, expect, it, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-calendar.js";
import type { GkCalendar } from "./gk-calendar.js";

describe("gk-calendar", () => {
  it("shows the month of the current value", async () => {
    const el = await fixture<GkCalendar>(
      html`<gk-calendar value="2026-09-17"></gk-calendar>`,
    );
    expect(el.shadowRoot?.querySelector("[part='title']")?.textContent).toMatch(/2026/);
    expect(el.shadowRoot?.querySelector("[part='title']")?.textContent).toMatch(/Sep|9/);
    const selected = el.shadowRoot?.querySelector("[part='day'].is-selected");
    expect(selected?.textContent?.trim()).toBe("17");
  });

  it("selects a day and emits change", async () => {
    const el = await fixture<GkCalendar>(
      html`<gk-calendar value="2026-09-17"></gk-calendar>`,
    );
    const spy = vi.fn();
    el.addEventListener("change", spy);
    const day = [...(el.shadowRoot?.querySelectorAll("[part='day']") ?? [])].find(
      (n) => n.textContent?.trim() === "18" && !(n as HTMLElement).classList.contains("is-outside"),
    ) as HTMLButtonElement;
    day.click();
    expect(el.value).toBe("2026-09-18");
    expect((spy.mock.calls[0][0] as CustomEvent).detail).toEqual({ value: "2026-09-18" });
  });

  it("moves to the next month", async () => {
    const el = await fixture<GkCalendar>(
      html`<gk-calendar value="2026-09-17"></gk-calendar>`,
    );
    (el.shadowRoot?.querySelector("[part='next']") as HTMLButtonElement).click();
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector("[part='title']")?.textContent).toMatch(/Oct|10/);
  });
});
