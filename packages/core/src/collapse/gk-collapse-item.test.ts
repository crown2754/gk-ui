import { describe, it, expect, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-collapse-item.js";
import type { GkCollapseItem } from "./gk-collapse-item.js";

const header = (el: GkCollapseItem) =>
  el.shadowRoot!.querySelector<HTMLButtonElement>("[part='header']")!;
const body = (el: GkCollapseItem) =>
  el.shadowRoot!.querySelector<HTMLElement>("[part='body']")!;
const panel = (el: GkCollapseItem) =>
  el.shadowRoot!.querySelector<HTMLElement>(".panel")!;

describe("gk-collapse-item", () => {
  it("has defaults", async () => {
    const el = await fixture<GkCollapseItem>(html`<gk-collapse-item></gk-collapse-item>`);
    expect(el.value).toBe("");
    expect(el.heading).toBe("");
    expect(el.open).toBe(false);
    expect(el.disabled).toBe(false);
  });

  it("renders heading text and exposes parts", async () => {
    const el = await fixture<GkCollapseItem>(
      html`<gk-collapse-item heading="Title">Body</gk-collapse-item>`,
    );
    expect(el.shadowRoot!.querySelector("[part='title']")!.textContent).toContain("Title");
    for (const part of ["header", "title", "extra", "chevron", "body"]) {
      expect(el.shadowRoot!.querySelector(`[part='${part}']`)).not.toBeNull();
    }
    expect(el.shadowRoot!.querySelector("slot[name='heading']")).not.toBeNull();
    expect(el.shadowRoot!.querySelector("slot[name='extra']")).not.toBeNull();
  });

  it("header is a button with aria-expanded/controls and body is labelled", async () => {
    const el = await fixture<GkCollapseItem>(
      html`<gk-collapse-item heading="T">B</gk-collapse-item>`,
    );
    const btn = header(el);
    expect(btn.tagName).toBe("BUTTON");
    expect(btn.getAttribute("aria-expanded")).toBe("false");
    expect(btn.getAttribute("aria-controls")).toBe(body(el).id);
    expect(body(el).getAttribute("role")).toBe("region");
    expect(body(el).getAttribute("aria-labelledby")).toBe(btn.id);
    el.open = true;
    await el.updateComplete;
    expect(btn.getAttribute("aria-expanded")).toBe("true");
  });

  it("generates unique ids per instance", async () => {
    const a = await fixture<GkCollapseItem>(html`<gk-collapse-item></gk-collapse-item>`);
    const b = await fixture<GkCollapseItem>(html`<gk-collapse-item></gk-collapse-item>`);
    expect(header(a).id).not.toBe(header(b).id);
    expect(body(a).id).not.toBe(body(b).id);
  });

  it("body wrapper is inert when closed and not when open", async () => {
    const el = await fixture<GkCollapseItem>(html`<gk-collapse-item>B</gk-collapse-item>`);
    expect(panel(el).hasAttribute("inert")).toBe(true);
    el.open = true;
    await el.updateComplete;
    expect(panel(el).hasAttribute("inert")).toBe(false);
    expect(panel(el).classList.contains("open")).toBe(true);
  });

  it("reflects open and disabled", async () => {
    const el = await fixture<GkCollapseItem>(
      html`<gk-collapse-item open disabled></gk-collapse-item>`,
    );
    expect(el.hasAttribute("open")).toBe(true);
    expect(el.hasAttribute("disabled")).toBe(true);
    el.open = false;
    await el.updateComplete;
    expect(el.hasAttribute("open")).toBe(false);
  });

  it("toggles standalone and emits change { open }", async () => {
    const el = await fixture<GkCollapseItem>(html`<gk-collapse-item>B</gk-collapse-item>`);
    const spy = vi.fn();
    el.addEventListener("change", spy);
    header(el).click();
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(spy).toHaveBeenCalledTimes(1);
    const event = spy.mock.calls[0][0] as CustomEvent<{ open: boolean }>;
    expect(event.detail).toEqual({ open: true });
    expect(event.bubbles).toBe(true);
    expect(event.composed).toBe(true);
    header(el).click();
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect((spy.mock.calls[1][0] as CustomEvent).detail).toEqual({ open: false });
  });

  it("disabled does not toggle or emit", async () => {
    const el = await fixture<GkCollapseItem>(
      html`<gk-collapse-item disabled>B</gk-collapse-item>`,
    );
    const spy = vi.fn();
    el.addEventListener("change", spy);
    expect(header(el).disabled).toBe(true);
    header(el).click();
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(spy).not.toHaveBeenCalled();
  });

  it("groupDisabled disables the header", async () => {
    const el = await fixture<GkCollapseItem>(html`<gk-collapse-item>B</gk-collapse-item>`);
    el.groupDisabled = true;
    await el.updateComplete;
    expect(header(el).disabled).toBe(true);
  });

  it("focus() focuses the header button", async () => {
    const el = await fixture<GkCollapseItem>(html`<gk-collapse-item>B</gk-collapse-item>`);
    el.focus();
    expect(el.shadowRoot!.activeElement).toBe(header(el));
  });
});
