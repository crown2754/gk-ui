import { describe, it, expect, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-checkbox.js";
import "./gk-checkbox-group.js";
import type { GkCheckbox } from "./gk-checkbox.js";
import type { GkCheckboxGroup } from "./gk-checkbox-group.js";

describe("gk-checkbox-group", () => {
  it("defaults value [], disabled false, size md", async () => {
    const el = await fixture<GkCheckboxGroup>(
      html`<gk-checkbox-group></gk-checkbox-group>`,
    );
    expect(el.value).toEqual([]);
    expect(el.disabled).toBe(false);
    expect(el.size).toBe("md");
  });

  it("toggles child values and emits string[] on the group only", async () => {
    const el = await fixture<GkCheckboxGroup>(html`
      <gk-checkbox-group>
        <gk-checkbox value="a">A</gk-checkbox>
        <gk-checkbox value="b">B</gk-checkbox>
      </gk-checkbox-group>
    `);
    const spy = vi.fn();
    el.addEventListener("change", spy);
    const a = el.querySelector('gk-checkbox[value="a"]') as GkCheckbox;
    a.click();
    await el.updateComplete;
    expect(el.value).toEqual(["a"]);
    expect(spy).toHaveBeenCalledTimes(1);
    const ev = spy.mock.calls[0][0] as CustomEvent<{ value: string[] }>;
    expect(ev).toBeInstanceOf(CustomEvent);
    expect(ev.bubbles).toBe(true);
    expect(ev.composed).toBe(true);
    expect(ev.detail).toEqual({ value: ["a"] });
    const b = el.querySelector('gk-checkbox[value="b"]') as GkCheckbox;
    b.click();
    await el.updateComplete;
    expect(el.value).toEqual(["a", "b"]);
    expect((spy.mock.calls[1][0] as CustomEvent).detail).toEqual({
      value: ["a", "b"],
    });
  });

  it("unchecking a child removes its value", async () => {
    const el = await fixture<GkCheckboxGroup>(html`
      <gk-checkbox-group .value=${["a", "b"]}>
        <gk-checkbox value="a">A</gk-checkbox>
        <gk-checkbox value="b">B</gk-checkbox>
      </gk-checkbox-group>
    `);
    const spy = vi.fn();
    el.addEventListener("change", spy);
    (el.querySelector('gk-checkbox[value="a"]') as GkCheckbox).click();
    await el.updateComplete;
    expect(el.value).toEqual(["b"]);
    expect((spy.mock.calls[0][0] as CustomEvent).detail).toEqual({
      value: ["b"],
    });
  });

  it("does not leak the child change event ({ checked }) outside the group", async () => {
    const el = await fixture<GkCheckboxGroup>(html`
      <gk-checkbox-group>
        <gk-checkbox value="a">A</gk-checkbox>
      </gk-checkbox-group>
    `);
    const details: unknown[] = [];
    el.parentElement!.addEventListener("change", (e) =>
      details.push((e as CustomEvent).detail),
    );
    (el.querySelector("gk-checkbox") as GkCheckbox).click();
    await el.updateComplete;
    expect(details).toEqual([{ value: ["a"] }]);
  });

  it("syncs child checked from value", async () => {
    const el = await fixture<GkCheckboxGroup>(html`
      <gk-checkbox-group>
        <gk-checkbox value="a">A</gk-checkbox>
        <gk-checkbox value="b">B</gk-checkbox>
      </gk-checkbox-group>
    `);
    el.value = ["b"];
    await el.updateComplete;
    const a = el.querySelector('gk-checkbox[value="a"]') as GkCheckbox;
    const b = el.querySelector('gk-checkbox[value="b"]') as GkCheckbox;
    expect(a.checked).toBe(false);
    expect(b.checked).toBe(true);
  });

  it("propagates size to children", async () => {
    const el = await fixture<GkCheckboxGroup>(html`
      <gk-checkbox-group size="lg">
        <gk-checkbox value="a">A</gk-checkbox>
      </gk-checkbox-group>
    `);
    await el.updateComplete;
    expect((el.querySelector("gk-checkbox") as GkCheckbox).size).toBe("lg");
  });

  it("disabled group blocks child toggles", async () => {
    const el = await fixture<GkCheckboxGroup>(html`
      <gk-checkbox-group disabled>
        <gk-checkbox value="a">A</gk-checkbox>
      </gk-checkbox-group>
    `);
    const spy = vi.fn();
    el.addEventListener("change", spy);
    (el.querySelector("gk-checkbox") as GkCheckbox).click();
    await el.updateComplete;
    expect(el.value).toEqual([]);
    expect(spy).not.toHaveBeenCalled();
  });
});
