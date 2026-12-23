import { describe, it, expect, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-radio.js";
import "./gk-radio-group.js";
import type { GkRadio } from "./gk-radio.js";
import type { GkRadioGroup } from "./gk-radio-group.js";

describe("gk-radio-group", () => {
  it("defaults value '', disabled false, size md", async () => {
    const el = await fixture<GkRadioGroup>(
      html`<gk-radio-group></gk-radio-group>`,
    );
    expect(el.value).toBe("");
    expect(el.disabled).toBe(false);
    expect(el.size).toBe("md");
  });

  it("selects one value and emits on the group", async () => {
    const el = await fixture<GkRadioGroup>(html`
      <gk-radio-group>
        <gk-radio value="a">A</gk-radio>
        <gk-radio value="b">B</gk-radio>
      </gk-radio-group>
    `);
    expect(el.getAttribute("role")).toBe("radiogroup");
    const spy = vi.fn();
    el.addEventListener("change", spy);
    (el.querySelector('gk-radio[value="b"]') as GkRadio).click();
    await el.updateComplete;
    expect(el.value).toBe("b");
    const a = el.querySelector('gk-radio[value="a"]') as GkRadio;
    const b = el.querySelector('gk-radio[value="b"]') as GkRadio;
    expect(a.checked).toBe(false);
    expect(b.checked).toBe(true);
    const ev = spy.mock.calls[0][0] as CustomEvent<{ value: string }>;
    expect(ev.detail).toEqual({ value: "b" });
    expect(ev.bubbles).toBe(true);
    expect(ev.composed).toBe(true);
  });

  it("does not leak the child change event outside the group", async () => {
    const el = await fixture<GkRadioGroup>(html`
      <gk-radio-group>
        <gk-radio value="a">A</gk-radio>
      </gk-radio-group>
    `);
    const details: unknown[] = [];
    el.parentElement!.addEventListener("change", (e) =>
      details.push((e as CustomEvent).detail),
    );
    (el.querySelector("gk-radio") as GkRadio).click();
    await el.updateComplete;
    expect(details).toEqual([{ value: "a" }]);
  });

  it("syncs child checked from value", async () => {
    const el = await fixture<GkRadioGroup>(html`
      <gk-radio-group>
        <gk-radio value="a">A</gk-radio>
        <gk-radio value="b">B</gk-radio>
      </gk-radio-group>
    `);
    el.value = "b";
    await el.updateComplete;
    expect((el.querySelector('gk-radio[value="a"]') as GkRadio).checked).toBe(
      false,
    );
    expect((el.querySelector('gk-radio[value="b"]') as GkRadio).checked).toBe(
      true,
    );
  });

  it("propagates size to children", async () => {
    const el = await fixture<GkRadioGroup>(html`
      <gk-radio-group size="sm">
        <gk-radio value="a">A</gk-radio>
      </gk-radio-group>
    `);
    await el.updateComplete;
    expect((el.querySelector("gk-radio") as GkRadio).size).toBe("sm");
  });

  it("arrow keys move selection skipping disabled", async () => {
    const el = await fixture<GkRadioGroup>(html`
      <gk-radio-group>
        <gk-radio value="a">A</gk-radio>
        <gk-radio value="b" disabled>B</gk-radio>
        <gk-radio value="c">C</gk-radio>
      </gk-radio-group>
    `);
    el.value = "a";
    await el.updateComplete;
    el.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
    );
    await el.updateComplete;
    expect(el.value).toBe("c");
    el.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }),
    );
    await el.updateComplete;
    expect(el.value).toBe("a");
  });

  it("arrow keys wrap around", async () => {
    const el = await fixture<GkRadioGroup>(html`
      <gk-radio-group value="b">
        <gk-radio value="a">A</gk-radio>
        <gk-radio value="b">B</gk-radio>
      </gk-radio-group>
    `);
    el.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }),
    );
    await el.updateComplete;
    expect(el.value).toBe("a");
  });

  it("disabled group blocks child select and keyboard", async () => {
    const el = await fixture<GkRadioGroup>(html`
      <gk-radio-group disabled>
        <gk-radio value="a">A</gk-radio>
      </gk-radio-group>
    `);
    const spy = vi.fn();
    el.addEventListener("change", spy);
    (el.querySelector("gk-radio") as GkRadio).click();
    el.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
    );
    await el.updateComplete;
    expect(el.value).toBe("");
    expect(spy).not.toHaveBeenCalled();
  });
});
