import { describe, it, expect, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-menu.js";
import "./gk-menu-item.js";
import "./gk-submenu.js";
import type { GkSubmenu } from "./gk-submenu.js";

const trigger = (el: GkSubmenu) => el.shadowRoot!.querySelector<HTMLButtonElement>(".control")!;
const panel = (el: GkSubmenu) => el.shadowRoot!.querySelector<HTMLElement>("[part='panel']")!;
const wrap = (el: GkSubmenu) => el.shadowRoot!.querySelector<HTMLElement>(".panel")!;

async function make() {
  return fixture<GkSubmenu>(
    html`<gk-submenu label="Products">
      <gk-menu-item value="a">A</gk-menu-item>
    </gk-submenu>`,
  );
}

describe("gk-submenu", () => {
  it("has defaults and renders an accessible trigger", async () => {
    const el = await make();
    expect(el.open).toBe(false);
    expect(el.disabled).toBe(false);
    expect(el.label).toBe("Products");
    const t = trigger(el);
    expect(t.getAttribute("role")).toBe("menuitem");
    expect(t.getAttribute("aria-haspopup")).toBe("true");
    expect(t.getAttribute("aria-expanded")).toBe("false");
    expect(t.getAttribute("aria-controls")).toBe(panel(el).id);
    expect(t.textContent).toContain("Products");
    expect(t.getAttribute("tabindex")).toBe("-1");
  });

  it("toggles on click, reflects open, emits open-change", async () => {
    const el = await make();
    const handler = vi.fn();
    el.addEventListener("open-change", handler);
    trigger(el).click();
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(el.hasAttribute("open")).toBe(true);
    expect(trigger(el).getAttribute("aria-expanded")).toBe("true");
    expect(wrap(el).classList.contains("open")).toBe(true);
    expect(wrap(el).hasAttribute("inert")).toBe(false);
    trigger(el).click();
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(handler).toHaveBeenCalledTimes(2);
    expect((handler.mock.calls[0][0] as CustomEvent).detail).toEqual({ open: true });
    expect((handler.mock.calls[1][0] as CustomEvent).detail).toEqual({ open: false });
    expect((handler.mock.calls[0][0] as Event).bubbles).toBe(true);
    expect((handler.mock.calls[0][0] as Event).composed).toBe(true);
  });

  it("keeps the panel inert while closed", async () => {
    const el = await make();
    expect(wrap(el).hasAttribute("inert")).toBe(true);
    el.open = true;
    await el.updateComplete;
    expect(wrap(el).hasAttribute("inert")).toBe(false);
  });

  it("does not emit open-change for programmatic changes", async () => {
    const el = await make();
    const handler = vi.fn();
    el.addEventListener("open-change", handler);
    el.open = true;
    await el.updateComplete;
    expect(handler).not.toHaveBeenCalled();
  });

  it("disabled submenus cannot be opened", async () => {
    const el = await make();
    el.disabled = true;
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener("open-change", handler);
    trigger(el).click();
    el.setOpen(true);
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(handler).not.toHaveBeenCalled();
    expect(trigger(el).hasAttribute("disabled")).toBe(true);
    expect(el.hasAttribute("disabled")).toBe(true);
  });

  it("uses the label slot over the label prop", async () => {
    const el = await fixture<GkSubmenu>(
      html`<gk-submenu label="Prop"><b slot="label">Slot</b></gk-submenu>`,
    );
    expect(el.shadowRoot!.querySelector("slot[name='label']")).not.toBeNull();
  });

  it("panel is a group inline and a menu when horizontal", async () => {
    const el = await make();
    expect(panel(el).getAttribute("role")).toBe("group");
    expect(panel(el).getAttribute("aria-labelledby")).toBe(trigger(el).id);
    el.mode = "horizontal";
    await el.updateComplete;
    expect(panel(el).getAttribute("role")).toBe("menu");
    expect(panel(el).getAttribute("aria-orientation")).toBe("vertical");
  });

  it("reflects active-path as an attribute", async () => {
    const el = await make();
    el.activePath = true;
    await el.updateComplete;
    expect(el.hasAttribute("active-path")).toBe(true);
  });

  it("stops listening for outside clicks once removed", async () => {
    const el = await make();
    el.mode = "horizontal";
    el.open = true;
    await el.updateComplete;
    el.remove();
    document.body.click();
    expect(el.open).toBe(true);
  });
});
