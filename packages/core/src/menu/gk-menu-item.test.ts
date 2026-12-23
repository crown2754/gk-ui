import { describe, it, expect, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-menu-item.js";
import type { GkMenuItem } from "./gk-menu-item.js";

const control = (el: GkMenuItem) => el.shadowRoot!.querySelector<HTMLElement>(".control")!;

describe("gk-menu-item", () => {
  it("has defaults and renders a menuitem button", async () => {
    const el = await fixture<GkMenuItem>(html`<gk-menu-item>Label</gk-menu-item>`);
    expect(el.value).toBe("");
    expect(el.disabled).toBe(false);
    expect(el.active).toBe(false);
    expect(el.href).toBeUndefined();
    const button = control(el);
    expect(button.tagName).toBe("BUTTON");
    expect(button.getAttribute("role")).toBe("menuitem");
    expect(button.getAttribute("type")).toBe("button");
  });

  it("is not a tab stop unless the parent makes it tabbable", async () => {
    const el = await fixture<GkMenuItem>(html`<gk-menu-item>Label</gk-menu-item>`);
    expect(control(el).getAttribute("tabindex")).toBe("-1");
    el.tabbable = true;
    await el.updateComplete;
    expect(control(el).getAttribute("tabindex")).toBe("0");
    el.disabled = true;
    await el.updateComplete;
    expect(control(el).getAttribute("tabindex")).toBe("-1");
  });

  it("reflects active and disabled and sets aria-current", async () => {
    const el = await fixture<GkMenuItem>(html`<gk-menu-item>Label</gk-menu-item>`);
    el.active = true;
    el.disabled = true;
    await el.updateComplete;
    expect(el.hasAttribute("active")).toBe(true);
    expect(el.hasAttribute("disabled")).toBe(true);
    expect(control(el).getAttribute("aria-current")).toBe("page");
    expect(control(el).hasAttribute("disabled")).toBe(true);
  });

  it("renders an anchor for href and drops the href when disabled", async () => {
    const el = await fixture<GkMenuItem>(html`<gk-menu-item href="/docs">Docs</gk-menu-item>`);
    expect(control(el).tagName).toBe("A");
    expect(control(el).getAttribute("href")).toBe("/docs");
    el.disabled = true;
    await el.updateComplete;
    expect(control(el).hasAttribute("href")).toBe(false);
    expect(control(el).getAttribute("aria-disabled")).toBe("true");
    expect(control(el).getAttribute("tabindex")).toBe("-1");
  });

  it("Space activates an anchor item", async () => {
    const el = await fixture<GkMenuItem>(html`<gk-menu-item href="#x">Docs</gk-menu-item>`);
    const anchor = control(el);
    const click = vi.fn((e: Event) => e.preventDefault());
    anchor.addEventListener("click", click);
    const event = new KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true });
    anchor.dispatchEvent(event);
    expect(click).toHaveBeenCalledTimes(1);
    expect(event.defaultPrevented).toBe(true);
  });

  it("renders label and icon slots and detects the icon", async () => {
    const el = await fixture<GkMenuItem>(
      html`<gk-menu-item><span slot="icon">*</span>Label</gk-menu-item>`,
    );
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector("slot[name='icon']")).not.toBeNull();
    expect(el.shadowRoot!.querySelector("[part='label'] slot")).not.toBeNull();
    expect(el.shadowRoot!.querySelector(".icon")!.classList.contains("has-icon")).toBe(true);
  });

  it("works standalone without a parent menu", async () => {
    const el = await fixture<GkMenuItem>(html`<gk-menu-item value="x">X</gk-menu-item>`);
    expect(() => control(el).click()).not.toThrow();
  });

  it("focus() focuses the inner control", async () => {
    const el = await fixture<GkMenuItem>(html`<gk-menu-item>X</gk-menu-item>`);
    el.focus();
    expect(el.shadowRoot!.activeElement).toBe(control(el));
  });
});
