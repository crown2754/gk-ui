import { describe, expect, it } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-layout.js";
import "./gk-layout-header.js";
import "./gk-layout-sider.js";
import "./gk-layout-content.js";
import "./gk-layout-footer.js";
import type { GkLayout } from "./gk-layout.js";
import type { GkLayoutSider } from "./gk-layout-sider.js";

describe("gk-layout", () => {
  it("marks has-sider when a sider child is present", async () => {
    const el = await fixture<GkLayout>(html`
      <gk-layout>
        <gk-layout-sider>Nav</gk-layout-sider>
        <gk-layout-content>Main</gk-layout-content>
      </gk-layout>
    `);
    await el.updateComplete;
    expect(el.hasSider).toBe(true);
    expect(el.hasAttribute("has-sider")).toBe(true);
  });

  it("does not mark has-sider without a sider", async () => {
    const el = await fixture<GkLayout>(html`
      <gk-layout>
        <gk-layout-header>Top</gk-layout-header>
        <gk-layout-content>Main</gk-layout-content>
      </gk-layout>
    `);
    await el.updateComplete;
    expect(el.hasSider).toBe(false);
  });
});

describe("gk-layout-sider", () => {
  it("defaults width 272 and can collapse", async () => {
    const el = await fixture<GkLayoutSider>(
      html`<gk-layout-sider>Nav</gk-layout-sider>`,
    );
    expect(el.width).toBe(272);
    expect(el.collapsedWidth).toBe(48);
    expect(el.collapsed).toBe(false);
    el.collapsed = true;
    await el.updateComplete;
    expect(el.hasAttribute("collapsed")).toBe(true);
    expect(el.style.getPropertyValue("--gk-layout-sider-width")).toBe("48px");
  });

  it("coerces numeric width attributes", async () => {
    const el = await fixture<GkLayoutSider>(
      html`<gk-layout-sider width="200">Nav</gk-layout-sider>`,
    );
    expect(el.width).toBe(200);
  });
});
