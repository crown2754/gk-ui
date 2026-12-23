import { describe, it, expect, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-menu.js";
import "./gk-menu-item.js";
import "./gk-submenu.js";
import "./gk-menu-group.js";
import type { GkMenu } from "./gk-menu.js";
import type { GkMenuItem } from "./gk-menu-item.js";
import type { GkSubmenu } from "./gk-submenu.js";

const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

async function settle(root: Element) {
  for (let i = 0; i < 3; i++) {
    await tick();
    const all = [root, ...root.querySelectorAll("*")] as Array<Element & { updateComplete?: Promise<unknown> }>;
    await Promise.all(all.map((el) => el.updateComplete));
  }
}

async function make(attrs: string, content?: string) {
  const wrapper = await fixture<HTMLDivElement>(html`<div></div>`);
  wrapper.innerHTML = `<gk-menu ${attrs}>${
    content ??
    `<gk-menu-item value="home">Home</gk-menu-item>
     <gk-menu-item value="docs" href="#docs">Docs</gk-menu-item>
     <gk-menu-item value="off" disabled>Off</gk-menu-item>
     <gk-menu-item value="about">About</gk-menu-item>`
  }</gk-menu>`;
  const el = wrapper.querySelector("gk-menu") as GkMenu;
  await settle(el);
  return el;
}

const item = (el: Element, value: string) =>
  el.querySelector(`gk-menu-item[value="${value}"]`) as GkMenuItem;
const sub = (el: Element, id: string) => el.querySelector(`gk-submenu#${id}`) as GkSubmenu;
const control = (target: GkMenuItem | GkSubmenu) =>
  target.shadowRoot!.querySelector<HTMLElement>(".control")!;
const tabindexOf = (target: GkMenuItem | GkSubmenu) => control(target).getAttribute("tabindex");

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

/** The entry that currently owns the shadow focus. */
function focused(el: GkMenu): Element | null {
  const all = el.querySelectorAll("gk-menu-item, gk-submenu");
  for (const entry of all) {
    try {
      if (entry.shadowRoot?.activeElement) return entry;
    } catch {
      // happy-dom throws for shadow roots that never held focus.
    }
  }
  return null;
}

const NESTED = `
  <gk-menu-item value="home">Home</gk-menu-item>
  <gk-submenu id="s1" label="Products">
    <gk-menu-item value="p1">Product 1</gk-menu-item>
    <gk-menu-item value="p2" disabled>Product 2</gk-menu-item>
    <gk-submenu id="s2" label="More">
      <gk-menu-item value="m1">More 1</gk-menu-item>
    </gk-submenu>
  </gk-submenu>
  <gk-submenu id="s3" label="Support">
    <gk-menu-item value="faq">FAQ</gk-menu-item>
  </gk-submenu>
  <gk-menu-item value="about">About</gk-menu-item>`;

describe("gk-menu", () => {
  it("has defaults", async () => {
    const el = await make("");
    expect(el.mode).toBe("vertical");
    expect(el.value).toBe("");
    expect(el.accordion).toBe(false);
    expect(el.size).toBe("md");
    expect(el.shadowRoot!.querySelector("[part='base']")).not.toBeNull();
  });

  it("exposes menu role and orientation, switching with mode", async () => {
    const el = await make("");
    expect(el.getAttribute("role")).toBe("menu");
    expect(el.getAttribute("aria-orientation")).toBe("vertical");
    el.mode = "horizontal";
    await settle(el);
    expect(el.getAttribute("role")).toBe("menubar");
    expect(el.getAttribute("aria-orientation")).toBe("horizontal");
    expect(el.getAttribute("mode")).toBe("horizontal");
  });

  it("pushes mode and size to its descendants", async () => {
    const el = await make('mode="horizontal" size="sm"', NESTED);
    expect(item(el, "home").mode).toBe("horizontal");
    expect(item(el, "home").size).toBe("sm");
    expect(sub(el, "s1").mode).toBe("horizontal");
    expect(item(el, "m1").size).toBe("sm");
  });

  it("computes nesting levels", async () => {
    const el = await make("", NESTED);
    expect(item(el, "home").level).toBe(0);
    expect(sub(el, "s1").level).toBe(0);
    expect(item(el, "p1").level).toBe(1);
    expect(sub(el, "s2").level).toBe(1);
    expect(item(el, "m1").level).toBe(2);
    expect(item(el, "m1").style.getPropertyValue("--_level")).toBe("2");
  });

  it("syncs active state from value", async () => {
    const el = await make('value="home"');
    expect(item(el, "home").active).toBe(true);
    expect(item(el, "about").active).toBe(false);
    el.value = "about";
    await settle(el);
    expect(item(el, "home").active).toBe(false);
    expect(item(el, "about").active).toBe(true);
    expect(item(el, "about").hasAttribute("active")).toBe(true);
  });

  it("marks the active item with aria-current=page", async () => {
    const el = await make('value="home"');
    expect(control(item(el, "home")).getAttribute("aria-current")).toBe("page");
    expect(control(item(el, "about")).hasAttribute("aria-current")).toBe(false);
  });

  it("selects on click: sets value and emits select with detail", async () => {
    const el = await make("");
    const handler = vi.fn();
    el.addEventListener("select", handler);
    control(item(el, "about")).click();
    await settle(el);
    expect(el.value).toBe("about");
    expect(item(el, "about").active).toBe(true);
    expect(handler).toHaveBeenCalledTimes(1);
    const detail = (handler.mock.calls[0][0] as CustomEvent).detail;
    expect(detail.value).toBe("about");
    expect(detail.item).toBe(item(el, "about"));
  });

  it("select bubbles and is composed", async () => {
    const el = await make("");
    const handler = vi.fn();
    document.addEventListener("select", handler);
    control(item(el, "home")).click();
    document.removeEventListener("select", handler);
    expect(handler).toHaveBeenCalledTimes(1);
    expect((handler.mock.calls[0][0] as Event).composed).toBe(true);
  });

  it("does not select disabled items", async () => {
    const el = await make("");
    const handler = vi.fn();
    el.addEventListener("select", handler);
    control(item(el, "off")).click();
    item(el, "off").dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await settle(el);
    expect(handler).not.toHaveBeenCalled();
    expect(el.value).toBe("");
    expect(control(item(el, "off")).hasAttribute("disabled")).toBe(true);
  });

  it("renders href items as anchors and still selects", async () => {
    const el = await make("");
    const anchor = control(item(el, "docs"));
    expect(anchor.tagName).toBe("A");
    expect(anchor.getAttribute("href")).toBe("#docs");
    expect(anchor.getAttribute("role")).toBe("menuitem");
    anchor.addEventListener("click", (e) => e.preventDefault());
    const handler = vi.fn();
    el.addEventListener("select", handler);
    anchor.click();
    await settle(el);
    expect(handler).toHaveBeenCalledTimes(1);
    expect(el.value).toBe("docs");
  });

  it("marks ancestor submenus with active-path", async () => {
    const el = await make('value="m1"', NESTED);
    expect(sub(el, "s1").activePath).toBe(true);
    expect(sub(el, "s2").activePath).toBe(true);
    expect(sub(el, "s3").activePath).toBe(false);
    expect(sub(el, "s1").hasAttribute("active-path")).toBe(true);
    el.value = "faq";
    await settle(el);
    expect(sub(el, "s1").activePath).toBe(false);
    expect(sub(el, "s3").activePath).toBe(true);
  });

  it("picks up dynamically added children", async () => {
    const el = await make('value="late"');
    const added = document.createElement("gk-menu-item");
    added.setAttribute("value", "late");
    added.textContent = "Late";
    el.appendChild(added);
    await settle(el);
    expect(added.active).toBe(true);
    expect(added.level).toBe(0);
    expect(added.mode).toBe("vertical");
    expect(control(added).getAttribute("role")).toBe("menuitem");
  });

  it("activates a dynamically added nested item and marks its submenu", async () => {
    const el = await make('value="n1"', NESTED);
    const added = document.createElement("gk-menu-item");
    added.setAttribute("value", "n1");
    sub(el, "s3").appendChild(added);
    await settle(el);
    expect(added.level).toBe(1);
    expect(added.active).toBe(true);
    expect(sub(el, "s3").activePath).toBe(true);
  });

  describe("accordion", () => {
    it("closes sibling submenus when one opens", async () => {
      const el = await make("accordion", NESTED);
      control(sub(el, "s1")).click();
      await settle(el);
      expect(sub(el, "s1").open).toBe(true);
      control(sub(el, "s3")).click();
      await settle(el);
      expect(sub(el, "s3").open).toBe(true);
      expect(sub(el, "s1").open).toBe(false);
    });

    it("keeps ancestors open when a nested submenu opens", async () => {
      const el = await make("accordion", NESTED);
      control(sub(el, "s1")).click();
      await settle(el);
      control(sub(el, "s2")).click();
      await settle(el);
      expect(sub(el, "s1").open).toBe(true);
      expect(sub(el, "s2").open).toBe(true);
    });

    it("trims several initially open submenus to the first", async () => {
      const el = await make(
        "accordion",
        `<gk-submenu id="a" label="A" open><gk-menu-item value="a1">A1</gk-menu-item></gk-submenu>
         <gk-submenu id="b" label="B" open><gk-menu-item value="b1">B1</gk-menu-item></gk-submenu>`,
      );
      expect(sub(el, "a").open).toBe(true);
      expect(sub(el, "b").open).toBe(false);
    });

    it("lets several submenus stay open without accordion", async () => {
      const el = await make("", NESTED);
      control(sub(el, "s1")).click();
      control(sub(el, "s3")).click();
      await settle(el);
      expect(sub(el, "s1").open).toBe(true);
      expect(sub(el, "s3").open).toBe(true);
    });
  });

  describe("roving tabindex (vertical)", () => {
    it("exposes a single tab stop, defaulting to the first enabled item", async () => {
      const el = await make("");
      expect(tabindexOf(item(el, "home"))).toBe("0");
      expect(tabindexOf(item(el, "docs"))).toBe("-1");
      expect(tabindexOf(item(el, "off"))).toBe("-1");
      expect(tabindexOf(item(el, "about"))).toBe("-1");
    });

    it("prefers the active item as tab stop", async () => {
      const el = await make('value="about"');
      expect(tabindexOf(item(el, "about"))).toBe("0");
      expect(tabindexOf(item(el, "home"))).toBe("-1");
    });

    it("ArrowDown / ArrowUp move the tab stop, skipping disabled items and wrapping", async () => {
      const el = await make("");
      key(control(item(el, "home")), "ArrowDown");
      await settle(el);
      expect(tabindexOf(item(el, "docs"))).toBe("0");
      key(control(item(el, "docs")), "ArrowDown");
      await settle(el);
      expect(tabindexOf(item(el, "about"))).toBe("0");
      expect(tabindexOf(item(el, "off"))).toBe("-1");
      key(control(item(el, "about")), "ArrowDown");
      await settle(el);
      expect(tabindexOf(item(el, "home"))).toBe("0");
      key(control(item(el, "home")), "ArrowUp");
      await settle(el);
      expect(tabindexOf(item(el, "about"))).toBe("0");
    });

    it("Home / End jump to the first / last enabled item", async () => {
      const el = await make("");
      key(control(item(el, "home")), "End");
      await settle(el);
      expect(tabindexOf(item(el, "about"))).toBe("0");
      expect(focused(el)).toBe(item(el, "about"));
      key(control(item(el, "about")), "Home");
      await settle(el);
      expect(tabindexOf(item(el, "home"))).toBe("0");
      expect(focused(el)).toBe(item(el, "home"));
    });

    it("prevents default on handled keys", async () => {
      const el = await make("");
      expect(key(control(item(el, "home")), "ArrowDown").defaultPrevented).toBe(true);
      expect(key(control(item(el, "docs")), "a").defaultPrevented).toBe(false);
    });

    it("only walks items of open submenus", async () => {
      const el = await make("", NESTED);
      key(control(item(el, "home")), "ArrowDown");
      await settle(el);
      expect(tabindexOf(sub(el, "s1"))).toBe("0");
      key(control(sub(el, "s1")), "ArrowDown");
      await settle(el);
      expect(tabindexOf(sub(el, "s3"))).toBe("0");
      expect(tabindexOf(item(el, "p1"))).toBe("-1");
    });

    it("ArrowRight opens a closed submenu, then moves into it", async () => {
      const el = await make("", NESTED);
      const handler = vi.fn();
      el.addEventListener("open-change", handler);
      key(control(sub(el, "s1")), "ArrowRight");
      await settle(el);
      expect(sub(el, "s1").open).toBe(true);
      expect(handler).toHaveBeenCalledTimes(1);
      expect((handler.mock.calls[0][0] as CustomEvent).detail).toEqual({ open: true });
      key(control(sub(el, "s1")), "ArrowRight");
      await settle(el);
      expect(focused(el)).toBe(item(el, "p1"));
      expect(tabindexOf(item(el, "p1"))).toBe("0");
    });

    it("skips disabled items inside submenus", async () => {
      const el = await make("", NESTED);
      sub(el, "s1").open = true;
      await settle(el);
      key(control(item(el, "p1")), "ArrowDown");
      await settle(el);
      expect(focused(el)).toBe(sub(el, "s2"));
    });

    it("ArrowLeft closes the open submenu and focuses its trigger", async () => {
      const el = await make("", NESTED);
      sub(el, "s1").open = true;
      await settle(el);
      key(control(item(el, "p1")), "ArrowLeft");
      await settle(el);
      expect(sub(el, "s1").open).toBe(false);
      expect(focused(el)).toBe(sub(el, "s1"));
      expect(tabindexOf(sub(el, "s1"))).toBe("0");
    });

    it("ArrowLeft on an open submenu trigger collapses it", async () => {
      const el = await make("", NESTED);
      sub(el, "s1").open = true;
      await settle(el);
      key(control(sub(el, "s1")), "ArrowLeft");
      await settle(el);
      expect(sub(el, "s1").open).toBe(false);
    });

    it("ArrowRight / ArrowLeft are ignored on plain items", async () => {
      const el = await make("");
      expect(key(control(item(el, "home")), "ArrowRight").defaultPrevented).toBe(false);
      expect(key(control(item(el, "home")), "ArrowLeft").defaultPrevented).toBe(false);
    });
  });

  describe("horizontal", () => {
    it("opens a popup, closes on outside click", async () => {
      const el = await make('mode="horizontal"', NESTED);
      control(sub(el, "s1")).click();
      await settle(el);
      expect(sub(el, "s1").open).toBe(true);
      const panel = sub(el, "s1").shadowRoot!.querySelector("[part='panel']")!;
      expect(panel.getAttribute("role")).toBe("menu");
      document.body.click();
      await settle(el);
      expect(sub(el, "s1").open).toBe(false);
    });

    it("keeps the popup open for clicks inside the menu panel area", async () => {
      const el = await make('mode="horizontal"', NESTED);
      control(sub(el, "s1")).click();
      await settle(el);
      sub(el, "s1").dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true }));
      await settle(el);
      expect(sub(el, "s1").open).toBe(true);
    });

    it("closes the popup when an item inside is selected", async () => {
      const el = await make('mode="horizontal"', NESTED);
      control(sub(el, "s1")).click();
      await settle(el);
      const handler = vi.fn();
      el.addEventListener("select", handler);
      control(item(el, "p1")).click();
      await settle(el);
      expect(handler).toHaveBeenCalledTimes(1);
      expect(el.value).toBe("p1");
      expect(sub(el, "s1").open).toBe(false);
      expect(sub(el, "s1").activePath).toBe(true);
    });

    it("opening another top-level submenu closes the first via outside click", async () => {
      const el = await make('mode="horizontal"', NESTED);
      control(sub(el, "s1")).click();
      await settle(el);
      control(sub(el, "s3")).click();
      await settle(el);
      expect(sub(el, "s1").open).toBe(false);
      expect(sub(el, "s3").open).toBe(true);
    });

    it("Escape closes the popup and returns focus to the trigger", async () => {
      const el = await make('mode="horizontal"', NESTED);
      sub(el, "s1").open = true;
      await settle(el);
      key(control(item(el, "p1")), "Escape");
      await settle(el);
      expect(sub(el, "s1").open).toBe(false);
      expect(focused(el)).toBe(sub(el, "s1"));
    });

    it("Escape on an open trigger closes it", async () => {
      const el = await make('mode="horizontal"', NESTED);
      sub(el, "s1").open = true;
      await settle(el);
      key(control(sub(el, "s1")), "Escape");
      await settle(el);
      expect(sub(el, "s1").open).toBe(false);
    });

    it("ArrowRight / ArrowLeft move across the top level and skip nothing enabled", async () => {
      const el = await make('mode="horizontal"', NESTED);
      expect(tabindexOf(item(el, "home"))).toBe("0");
      key(control(item(el, "home")), "ArrowRight");
      await settle(el);
      expect(tabindexOf(sub(el, "s1"))).toBe("0");
      expect(tabindexOf(item(el, "home"))).toBe("-1");
      key(control(sub(el, "s1")), "ArrowLeft");
      await settle(el);
      expect(tabindexOf(item(el, "home"))).toBe("0");
      key(control(item(el, "home")), "ArrowLeft");
      await settle(el);
      expect(tabindexOf(item(el, "about"))).toBe("0");
    });

    it("keeps popup items out of the tab sequence", async () => {
      const el = await make('mode="horizontal"', NESTED);
      sub(el, "s1").open = true;
      await settle(el);
      expect(tabindexOf(item(el, "p1"))).toBe("-1");
    });

    it("ArrowDown opens a submenu and focuses its first enabled item", async () => {
      const el = await make('mode="horizontal"', NESTED);
      key(control(sub(el, "s1")), "ArrowDown");
      await settle(el);
      expect(sub(el, "s1").open).toBe(true);
      expect(focused(el)).toBe(item(el, "p1"));
      // Roving tab stop stays on the top-level trigger.
      expect(tabindexOf(sub(el, "s1"))).toBe("0");
    });

    it("ArrowDown / ArrowUp / Home / End navigate inside the popup, skipping disabled", async () => {
      const el = await make('mode="horizontal"', NESTED);
      sub(el, "s1").open = true;
      await settle(el);
      key(control(item(el, "p1")), "ArrowDown");
      await settle(el);
      expect(focused(el)).toBe(sub(el, "s2"));
      key(control(sub(el, "s2")), "ArrowDown");
      await settle(el);
      expect(focused(el)).toBe(item(el, "p1"));
      key(control(item(el, "p1")), "End");
      await settle(el);
      expect(focused(el)).toBe(sub(el, "s2"));
      key(control(sub(el, "s2")), "Home");
      await settle(el);
      expect(focused(el)).toBe(item(el, "p1"));
      key(control(item(el, "p1")), "ArrowUp");
      await settle(el);
      expect(focused(el)).toBe(sub(el, "s2"));
    });

    it("ArrowRight in a popup moves to the next top-level entry and closes it", async () => {
      const el = await make('mode="horizontal"', NESTED);
      sub(el, "s1").open = true;
      await settle(el);
      key(control(item(el, "p1")), "ArrowRight");
      await settle(el);
      expect(sub(el, "s1").open).toBe(false);
      expect(focused(el)).toBe(sub(el, "s3"));
      expect(tabindexOf(sub(el, "s3"))).toBe("0");
    });

    it("ArrowLeft in a popup moves to the previous top-level entry", async () => {
      const el = await make('mode="horizontal"', NESTED);
      sub(el, "s1").open = true;
      await settle(el);
      key(control(item(el, "p1")), "ArrowLeft");
      await settle(el);
      expect(sub(el, "s1").open).toBe(false);
      expect(focused(el)).toBe(item(el, "home"));
    });

    it("ArrowRight opens a nested popup and ArrowLeft returns to its trigger", async () => {
      const el = await make('mode="horizontal"', NESTED);
      sub(el, "s1").open = true;
      await settle(el);
      key(control(sub(el, "s2")), "ArrowRight");
      await settle(el);
      expect(sub(el, "s2").open).toBe(true);
      expect(focused(el)).toBe(item(el, "m1"));
      key(control(item(el, "m1")), "ArrowLeft");
      await settle(el);
      expect(sub(el, "s2").open).toBe(false);
      expect(sub(el, "s1").open).toBe(true);
      expect(focused(el)).toBe(sub(el, "s2"));
    });
  });
});
