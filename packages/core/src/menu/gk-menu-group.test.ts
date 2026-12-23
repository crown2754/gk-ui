import { describe, it, expect } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-menu.js";
import "./gk-menu-item.js";
import "./gk-menu-group.js";
import type { GkMenu } from "./gk-menu.js";
import type { GkMenuGroup } from "./gk-menu-group.js";

const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

describe("gk-menu-group", () => {
  it("renders a heading and labels the group with it", async () => {
    const el = await fixture<GkMenuGroup>(
      html`<gk-menu-group label="Account"><gk-menu-item value="a">A</gk-menu-item></gk-menu-group>`,
    );
    const heading = el.shadowRoot!.querySelector("[part='heading']")!;
    const group = el.shadowRoot!.querySelector("[part='group']")!;
    expect(heading.textContent!.trim()).toBe("Account");
    expect(group.getAttribute("role")).toBe("group");
    expect(group.getAttribute("aria-labelledby")).toBe(heading.id);
    expect(heading.id).not.toBe("");
  });

  it("omits the heading and labelledby without a label", async () => {
    const el = await fixture<GkMenuGroup>(html`<gk-menu-group></gk-menu-group>`);
    expect(el.shadowRoot!.querySelector("[part='heading']")).toBeNull();
    expect(el.shadowRoot!.querySelector("[part='group']")!.hasAttribute("aria-labelledby")).toBe(false);
  });

  it("updates the heading when label changes", async () => {
    const el = await fixture<GkMenuGroup>(html`<gk-menu-group label="One"></gk-menu-group>`);
    el.label = "Two";
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector("[part='heading']")!.textContent!.trim()).toBe("Two");
  });

  it("takes mode, size and level from the parent menu; items inside stay selectable", async () => {
    const wrapper = await fixture<HTMLDivElement>(html`<div></div>`);
    wrapper.innerHTML = `<gk-menu mode="horizontal" size="sm" value="a">
      <gk-menu-group label="G"><gk-menu-item value="a">A</gk-menu-item></gk-menu-group>
    </gk-menu>`;
    const menu = wrapper.querySelector("gk-menu") as GkMenu;
    await tick();
    await tick();
    const group = menu.querySelector("gk-menu-group") as GkMenuGroup;
    await group.updateComplete;
    expect(group.mode).toBe("horizontal");
    expect(group.size).toBe("sm");
    expect(group.level).toBe(0);
    const item = menu.querySelector("gk-menu-item") as HTMLElement & { active: boolean };
    expect(item.active).toBe(true);
  });

  it("includes grouped items in roving tabindex", async () => {
    const wrapper = await fixture<HTMLDivElement>(html`<div></div>`);
    wrapper.innerHTML = `<gk-menu>
      <gk-menu-group label="G">
        <gk-menu-item value="a">A</gk-menu-item>
        <gk-menu-item value="b">B</gk-menu-item>
      </gk-menu-group>
    </gk-menu>`;
    await tick();
    await tick();
    const items = [...wrapper.querySelectorAll("gk-menu-item")] as HTMLElement[];
    await Promise.all(items.map((i) => (i as unknown as { updateComplete: Promise<unknown> }).updateComplete));
    const tab = (i: HTMLElement) => i.shadowRoot!.querySelector(".control")!.getAttribute("tabindex");
    expect(tab(items[0])).toBe("0");
    expect(tab(items[1])).toBe("-1");
  });
});
