import { describe, it, expect, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-textarea.js";
import type { GkTextarea } from "./gk-textarea.js";

const getTa = (el: GkTextarea) =>
  el.shadowRoot?.querySelector("textarea[part='textarea']") as HTMLTextAreaElement;
const getClear = (el: GkTextarea) =>
  el.shadowRoot?.querySelector("button[part='clear']") as HTMLButtonElement | null;
const getCount = (el: GkTextarea) =>
  el.shadowRoot?.querySelector("[part='count']") as HTMLElement | null;

function type(el: GkTextarea, value: string) {
  const ta = getTa(el);
  ta.value = value;
  ta.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
}

describe("gk-textarea", () => {
  it("has expected defaults", async () => {
    const el = await fixture<GkTextarea>(html`<gk-textarea></gk-textarea>`);
    expect(el.value).toBe("");
    expect(el.placeholder).toBe("");
    expect(el.size).toBe("md");
    expect(el.status).toBe("");
    expect(el.rows).toBe(3);
    expect(el.resize).toBe("vertical");
    expect(el.disabled).toBe(false);
    expect(el.readonly).toBe(false);
    expect(el.clearable).toBe(false);
    expect(el.autosize).toBe(false);
    expect(el.showCount).toBe(false);
    expect(el.maxlength).toBeUndefined();
    expect(el.getAttribute("size")).toBe("md");
    expect(el.getAttribute("resize")).toBe("vertical");
    expect(getTa(el).hasAttribute("maxlength")).toBe(false);
    expect(el.shadowRoot?.querySelector("[part='base']")).toBeTruthy();
  });

  it("reads attributes and reflects size, status, resize", async () => {
    const el = await fixture<GkTextarea>(html`
      <gk-textarea
        size="lg"
        status="error"
        resize="both"
        rows="5"
        name="note"
        placeholder="Write"
        value="hello"
        maxlength="20"
        show-count
        min-rows="2"
        max-rows="6"
      ></gk-textarea>
    `);
    expect(el.size).toBe("lg");
    expect(el.status).toBe("error");
    expect(el.resize).toBe("both");
    expect(el.rows).toBe(5);
    expect(el.name).toBe("note");
    expect(el.maxlength).toBe(20);
    expect(el.showCount).toBe(true);
    expect(el.minRows).toBe(2);
    expect(el.maxRows).toBe(6);
    expect(getTa(el).value).toBe("hello");
    expect(getTa(el).placeholder).toBe("Write");
    expect(Number(getTa(el).rows)).toBe(5);
    expect(getTa(el).getAttribute("maxlength")).toBe("20");

    el.size = "sm";
    el.status = "success";
    el.resize = "none";
    await el.updateComplete;
    expect(el.getAttribute("size")).toBe("sm");
    expect(el.getAttribute("status")).toBe("success");
    expect(el.getAttribute("resize")).toBe("none");
  });

  it("typing updates value and dispatches a bubbling composed CustomEvent", async () => {
    const el = await fixture<GkTextarea>(html`<gk-textarea></gk-textarea>`);
    const spy = vi.fn();
    el.addEventListener("input", spy);
    type(el, "hi");
    await el.updateComplete;
    expect(el.value).toBe("hi");
    expect(spy).toHaveBeenCalledTimes(1);
    const ev = spy.mock.calls[0][0] as CustomEvent;
    expect(ev).toBeInstanceOf(CustomEvent);
    expect(ev.bubbles).toBe(true);
    expect(ev.composed).toBe(true);
    expect(ev.detail).toEqual({ value: "hi" });
  });

  it("does not leak the native input event to the host", async () => {
    const parent = await fixture<HTMLDivElement>(
      html`<div><gk-textarea></gk-textarea></div>`,
    );
    const el = parent.querySelector("gk-textarea") as GkTextarea;
    const spy = vi.fn();
    parent.addEventListener("input", spy);
    type(el, "a");
    await el.updateComplete;
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0]).toBeInstanceOf(CustomEvent);
    expect((spy.mock.calls[0][0] as CustomEvent).detail).toEqual({ value: "a" });
  });

  it("dispatches CustomEvent change on native change and does not leak native", async () => {
    const el = await fixture<GkTextarea>(
      html`<gk-textarea value="abc"></gk-textarea>`,
    );
    const spy = vi.fn();
    el.addEventListener("change", spy);
    getTa(el).dispatchEvent(
      new Event("change", { bubbles: true, composed: true }),
    );
    expect(spy).toHaveBeenCalledTimes(1);
    const ev = spy.mock.calls[0][0] as CustomEvent;
    expect(ev).toBeInstanceOf(CustomEvent);
    expect(ev.bubbles).toBe(true);
    expect(ev.composed).toBe(true);
    expect(ev.detail).toEqual({ value: "abc" });
  });

  it("disabled and readonly are passed to the native textarea", async () => {
    const el = await fixture<GkTextarea>(
      html`<gk-textarea disabled readonly clearable value="x"></gk-textarea>`,
    );
    expect(getTa(el).disabled).toBe(true);
    expect(getTa(el).readOnly).toBe(true);
    expect(getClear(el)).toBeNull();
    el.disabled = false;
    await el.updateComplete;
    expect(getTa(el).disabled).toBe(false);
    expect(getClear(el)).toBeNull(); // still readonly
    el.readonly = false;
    await el.updateComplete;
    expect(getClear(el)).toBeTruthy();
  });

  it("shows count `n / max` with maxlength and plain `n` without", async () => {
    const el = await fixture<GkTextarea>(
      html`<gk-textarea show-count maxlength="10" value="abc"></gk-textarea>`,
    );
    expect(getCount(el)?.textContent?.trim()).toBe("3 / 10");
    type(el, "abcde");
    await el.updateComplete;
    expect(getCount(el)?.textContent?.trim()).toBe("5 / 10");

    el.maxlength = undefined;
    await el.updateComplete;
    expect(getCount(el)?.textContent?.trim()).toBe("5");
    expect(getTa(el).hasAttribute("maxlength")).toBe(false);

    el.showCount = false;
    await el.updateComplete;
    expect(getCount(el)).toBeNull();
  });

  it("accepts maxlength set as a string property (Vue binds attrs as props)", async () => {
    const el = await fixture<GkTextarea>(
      html`<gk-textarea show-count value="ab"></gk-textarea>`,
    );
    (el as unknown as { maxlength: string }).maxlength = "50";
    await el.updateComplete;
    expect(getCount(el)?.textContent?.trim()).toBe("2 / 50");
    expect(getTa(el).getAttribute("maxlength")).toBe("50");
  });

  it("clear button is only rendered when clearable, non-empty, interactive", async () => {
    const el = await fixture<GkTextarea>(
      html`<gk-textarea clearable value=""></gk-textarea>`,
    );
    expect(getClear(el)).toBeNull();
    el.value = "x";
    await el.updateComplete;
    expect(getClear(el)).toBeTruthy();
    el.disabled = true;
    await el.updateComplete;
    expect(getClear(el)).toBeNull();
    el.disabled = false;
    el.clearable = false;
    await el.updateComplete;
    expect(getClear(el)).toBeNull();
  });

  it("clear empties value and dispatches input and change with detail", async () => {
    const el = await fixture<GkTextarea>(
      html`<gk-textarea value="abc" clearable></gk-textarea>`,
    );
    const onInput = vi.fn();
    const onChange = vi.fn();
    el.addEventListener("input", onInput);
    el.addEventListener("change", onChange);
    getClear(el)!.click();
    await el.updateComplete;
    expect(el.value).toBe("");
    expect(getTa(el).value).toBe("");
    expect(onInput).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect((onInput.mock.calls[0][0] as CustomEvent).detail).toEqual({ value: "" });
    expect((onChange.mock.calls[0][0] as CustomEvent).detail).toEqual({ value: "" });
    expect(getClear(el)).toBeNull();
  });

  it("autosize sets an explicit height and recomputes on value/rows changes", async () => {
    const el = await fixture<GkTextarea>(
      html`<gk-textarea autosize min-rows="2" max-rows="4"></gk-textarea>`,
    );
    expect(el.hasAttribute("autosize")).toBe(true);
    expect(getTa(el).style.height).toMatch(/px$/);
    const before = getTa(el).style.height;

    expect(() => {
      el.value = "line1\nline2\nline3\nline4\nline5\nline6";
    }).not.toThrow();
    await el.updateComplete;
    expect(getTa(el).style.height).toMatch(/px$/);

    el.minRows = 3;
    el.maxRows = 8;
    el.rows = 5;
    await el.updateComplete;
    expect(getTa(el).style.height).toMatch(/px$/);
    // happy-dom: no layout, so only clamping by min rows is observable.
    expect(parseFloat(getTa(el).style.height)).toBeGreaterThanOrEqual(
      parseFloat(before),
    );
    expect(() => el.adjustHeight()).not.toThrow();
  });

  it("autosize off leaves height unset; turning it off clears the height", async () => {
    const el = await fixture<GkTextarea>(
      html`<gk-textarea value="a\nb"></gk-textarea>`,
    );
    expect(getTa(el).style.height).toBe("");
    el.autosize = true;
    await el.updateComplete;
    expect(getTa(el).style.height).toMatch(/px$/);
    el.autosize = false;
    await el.updateComplete;
    expect(getTa(el).style.height).toBe("");
  });
});
