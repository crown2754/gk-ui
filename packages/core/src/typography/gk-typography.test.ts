import { describe, expect, it } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-title.js";
import "./gk-text.js";
import "./gk-p.js";
import type { GkTitle } from "./gk-title.js";
import type { GkText } from "./gk-text.js";
import type { GkP } from "./gk-p.js";

describe("gk-title", () => {
  it("defaults to level 1 and renders an h1", async () => {
    const el = await fixture<GkTitle>(html`<gk-title>Hello</gk-title>`);
    expect(el.level).toBe(1);
    expect(el.shadowRoot?.querySelector("h1")).toBeTruthy();
    expect(el.textContent?.trim()).toBe("Hello");
  });

  it("renders the heading tag for the given level", async () => {
    const el = await fixture<GkTitle>(html`<gk-title level="3">Section</gk-title>`);
    expect(el.level).toBe(3);
    expect(el.shadowRoot?.querySelector("h3")).toBeTruthy();
    expect(el.shadowRoot?.querySelector("h1")).toBeNull();
  });

  it("clamps an out-of-range level to 1–6", async () => {
    const el = await fixture<GkTitle>(html`<gk-title level="9">X</gk-title>`);
    expect(el.level).toBe(6);
    expect(el.shadowRoot?.querySelector("h6")).toBeTruthy();
  });
});

describe("gk-text", () => {
  it("defaults to type default", async () => {
    const el = await fixture<GkText>(html`<gk-text>Body</gk-text>`);
    expect(el.type).toBe("default");
    expect(el.textContent?.trim()).toBe("Body");
  });

  it("reflects type and decorations", async () => {
    const el = await fixture<GkText>(
      html`<gk-text type="success" strong italic>Ok</gk-text>`,
    );
    expect(el.getAttribute("type")).toBe("success");
    expect(el.hasAttribute("strong")).toBe(true);
    expect(el.hasAttribute("italic")).toBe(true);
  });

  it("applies ellipsis when set", async () => {
    const el = await fixture<GkText>(
      html`<gk-text ellipsis>Long text</gk-text>`,
    );
    const base = el.shadowRoot?.querySelector("[part='base']") as HTMLElement;
    expect(base.classList.contains("is-ellipsis")).toBe(true);
  });
});

describe("gk-p", () => {
  it("renders paragraph content", async () => {
    const el = await fixture<GkP>(html`<gk-p>Paragraph</gk-p>`);
    expect(el.shadowRoot?.querySelector("p")).toBeTruthy();
    expect(el.textContent?.trim()).toBe("Paragraph");
  });
});
