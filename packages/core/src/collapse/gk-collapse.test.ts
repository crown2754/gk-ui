import { describe, it, expect, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-collapse.js";
import "./gk-collapse-item.js";
import type { GkCollapse } from "./gk-collapse.js";
import type { GkCollapseItem } from "./gk-collapse-item.js";

const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

async function settle(el: GkCollapse) {
  await el.updateComplete;
  await tick();
  await Promise.all([...el.children].map((c) => (c as GkCollapseItem).updateComplete));
  await el.updateComplete;
}

async function make(attrs = "") {
  const wrapper = await fixture<HTMLDivElement>(
    html`<div></div>`,
  );
  wrapper.innerHTML = `<gk-collapse ${attrs}>
    <gk-collapse-item value="a" heading="A">Content A</gk-collapse-item>
    <gk-collapse-item value="b" heading="B" disabled>Content B</gk-collapse-item>
    <gk-collapse-item value="c" heading="C">Content C</gk-collapse-item>
    <gk-collapse-item value="d" heading="D">Content D</gk-collapse-item>
  </gk-collapse>`;
  const el = wrapper.querySelector("gk-collapse") as GkCollapse;
  await settle(el);
  return el;
}

const item = (el: GkCollapse, value: string) =>
  el.querySelector(`gk-collapse-item[value="${value}"]`) as GkCollapseItem;
const btn = (it: GkCollapseItem) =>
  it.shadowRoot!.querySelector<HTMLButtonElement>("[part='header']")!;

async function click(el: GkCollapse, value: string) {
  btn(item(el, value)).click();
  await settle(el);
}

function key(target: Element, k: string) {
  const event = new KeyboardEvent("keydown", {
    key: k,
    bubbles: true,
    composed: true,
    cancelable: true,
  });
  target.dispatchEvent(event);
  return event;
}

describe("gk-collapse", () => {
  it("has defaults", async () => {
    const el = await make();
    expect(el.value).toEqual([]);
    expect(el.accordion).toBe(false);
    expect(el.size).toBe("md");
    expect(el.bordered).toBe(true);
    expect(el.disabled).toBe(false);
    expect(el.shadowRoot!.querySelector("[part='base']")).not.toBeNull();
    expect(item(el, "a").open).toBe(false);
  });

  it("syncs items' open state from value", async () => {
    const el = await make();
    el.value = ["a", "c"];
    await settle(el);
    expect(item(el, "a").open).toBe(true);
    expect(item(el, "c").open).toBe(true);
    expect(item(el, "d").open).toBe(false);
    expect(btn(item(el, "a")).getAttribute("aria-expanded")).toBe("true");
  });

  it("parses value attribute 'a,b'", async () => {
    const el = await make('value="a, c"');
    expect(el.value).toEqual(["a", "c"]);
    expect(item(el, "a").open).toBe(true);
    expect(item(el, "c").open).toBe(true);
  });

  it("toggle opens and closes, syncing group value", async () => {
    const el = await make();
    await click(el, "a");
    expect(el.value).toEqual(["a"]);
    expect(item(el, "a").open).toBe(true);
    await click(el, "c");
    expect(el.value).toEqual(["a", "c"]);
    await click(el, "a");
    expect(el.value).toEqual(["c"]);
    expect(item(el, "a").open).toBe(false);
  });

  it("accordion: opening one closes others", async () => {
    const el = await make("accordion");
    await click(el, "a");
    expect(el.value).toEqual(["a"]);
    await click(el, "c");
    expect(el.value).toEqual(["c"]);
    expect(item(el, "a").open).toBe(false);
    expect(item(el, "c").open).toBe(true);
    await click(el, "c");
    expect(el.value).toEqual([]);
  });

  it("accordion trims value to the first entry", async () => {
    const el = await make("accordion");
    el.value = ["c", "d", "a"];
    await settle(el);
    expect(el.value).toEqual(["c"]);
    expect(item(el, "c").open).toBe(true);
    expect(item(el, "d").open).toBe(false);
    const attr = await make('accordion value="a,c"');
    expect(attr.value).toEqual(["a"]);
  });

  it("emits change with value, bubbles, composed", async () => {
    const el = await make();
    const spy = vi.fn();
    el.addEventListener("change", spy);
    await click(el, "a");
    expect(spy).toHaveBeenCalledTimes(1);
    const event = spy.mock.calls[0][0] as CustomEvent<{ value: string[] }>;
    expect(event.detail).toEqual({ value: ["a"] });
    expect(event.bubbles).toBe(true);
    expect(event.composed).toBe(true);
  });

  it("child's own change event does not leak outside the group", async () => {
    const el = await make();
    const outer = vi.fn();
    const onItem = vi.fn();
    el.parentElement!.addEventListener("change", outer);
    item(el, "a").addEventListener("change", onItem);
    await click(el, "a");
    expect(onItem).not.toHaveBeenCalled();
    expect(outer).toHaveBeenCalledTimes(1);
    expect((outer.mock.calls[0][0] as CustomEvent).detail).toEqual({ value: ["a"] });
  });

  it("does not intercept change events from content inside the body", async () => {
    const el = await make();
    const outer = vi.fn();
    el.parentElement!.addEventListener("change", outer);
    const input = document.createElement("input");
    item(el, "a").appendChild(input);
    input.dispatchEvent(new Event("change", { bubbles: true }));
    expect(outer).toHaveBeenCalledTimes(1);
  });

  it("disabled item cannot toggle", async () => {
    const el = await make();
    const spy = vi.fn();
    el.addEventListener("change", spy);
    await click(el, "b");
    expect(el.value).toEqual([]);
    expect(item(el, "b").open).toBe(false);
    expect(spy).not.toHaveBeenCalled();
  });

  it("disabled group disables every item", async () => {
    const el = await make("disabled");
    const spy = vi.fn();
    el.addEventListener("change", spy);
    for (const v of ["a", "c", "d"]) expect(btn(item(el, v)).disabled).toBe(true);
    await click(el, "a");
    expect(spy).not.toHaveBeenCalled();
    expect(el.value).toEqual([]);
    el.disabled = false;
    await settle(el);
    expect(btn(item(el, "a")).disabled).toBe(false);
  });

  it("body is inert when closed and focusable when open", async () => {
    const el = await make();
    const panel = item(el, "a").shadowRoot!.querySelector(".panel")!;
    expect(panel.hasAttribute("inert")).toBe(true);
    await click(el, "a");
    expect(panel.hasAttribute("inert")).toBe(false);
  });

  it("aria-controls/labelledby link header and body per item", async () => {
    const el = await make();
    for (const v of ["a", "c"]) {
      const root = item(el, v).shadowRoot!;
      const header = root.querySelector("[part='header']")!;
      const bodyEl = root.querySelector("[part='body']")!;
      expect(header.getAttribute("aria-controls")).toBe(bodyEl.id);
      expect(bodyEl.getAttribute("aria-labelledby")).toBe(header.id);
    }
  });

  it("ArrowDown/ArrowUp move focus skipping disabled and wrapping", async () => {
    const el = await make();
    item(el, "a").focus();
    const e = key(btn(item(el, "a")), "ArrowDown");
    expect(e.defaultPrevented).toBe(true);
    expect(item(el, "c").shadowRoot!.activeElement).toBe(btn(item(el, "c")));
    key(btn(item(el, "c")), "ArrowDown");
    expect(item(el, "d").shadowRoot!.activeElement).toBe(btn(item(el, "d")));
    key(btn(item(el, "d")), "ArrowDown");
    expect(item(el, "a").shadowRoot!.activeElement).toBe(btn(item(el, "a")));
    key(btn(item(el, "a")), "ArrowUp");
    expect(item(el, "d").shadowRoot!.activeElement).toBe(btn(item(el, "d")));
    key(btn(item(el, "c")), "ArrowUp");
    expect(item(el, "a").shadowRoot!.activeElement).toBe(btn(item(el, "a")));
  });

  it("Home/End focus the first/last enabled header", async () => {
    const el = await make();
    item(el, "c").focus();
    key(btn(item(el, "c")), "End");
    expect(item(el, "d").shadowRoot!.activeElement).toBe(btn(item(el, "d")));
    key(btn(item(el, "d")), "Home");
    expect(item(el, "a").shadowRoot!.activeElement).toBe(btn(item(el, "a")));
  });

  it("ignores other keys", async () => {
    const el = await make();
    const e = key(btn(item(el, "a")), "x");
    expect(e.defaultPrevented).toBe(false);
  });

  it("syncs dynamically added items", async () => {
    const el = await make();
    el.value = ["e"];
    await settle(el);
    const added = document.createElement("gk-collapse-item") as GkCollapseItem;
    added.setAttribute("value", "e");
    added.setAttribute("heading", "E");
    el.appendChild(added);
    await settle(el);
    expect(added.open).toBe(true);
    await click(el, "e");
    expect(el.value).toEqual([]);
  });

  it("reflects size and bordered", async () => {
    const el = await make('size="lg"');
    expect(el.getAttribute("size")).toBe("lg");
    expect(el.hasAttribute("bordered")).toBe(true);
    expect(el.shadowRoot!.querySelector("[part='base']")!.classList.contains("bordered")).toBe(true);
    el.bordered = false;
    await settle(el);
    expect(el.hasAttribute("bordered")).toBe(false);
    expect(el.shadowRoot!.querySelector("[part='base']")!.classList.contains("bordered")).toBe(false);
  });
});
