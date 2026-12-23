import { describe, it, expect } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-option.js";
import type { GkOption, GkOptionGroup } from "./gk-option.js";

describe("gk-option", () => {
  it("defaults value '' and disabled false", async () => {
    const el = await fixture<GkOption>(html`<gk-option>Label</gk-option>`);
    expect(el.value).toBe("");
    expect(el.disabled).toBe(false);
  });

  it("reads value from attribute", async () => {
    const el = await fixture<GkOption>(
      html`<gk-option value="x">X</gk-option>`,
    );
    expect(el.value).toBe("x");
  });

  it("reflects disabled to attribute", async () => {
    const el = await fixture<GkOption>(
      html`<gk-option value="x">X</gk-option>`,
    );
    el.disabled = true;
    await el.updateComplete;
    expect(el.hasAttribute("disabled")).toBe(true);
  });

  it("renders its label through the default slot", async () => {
    const el = await fixture<GkOption>(html`<gk-option>Apple</gk-option>`);
    const slot = el.shadowRoot?.querySelector("slot") as HTMLSlotElement;
    expect(slot).toBeTruthy();
    expect(
      slot
        .assignedNodes({ flatten: true })
        .map((n) => n.textContent)
        .join(""),
    ).toBe("Apple");
  });
});

describe("gk-option-group", () => {
  it("defaults label '' and disabled false", async () => {
    const el = await fixture<GkOptionGroup>(
      html`<gk-option-group></gk-option-group>`,
    );
    expect(el.label).toBe("");
    expect(el.disabled).toBe(false);
  });

  it("reads label and disabled", async () => {
    const el = await fixture<GkOptionGroup>(
      html`<gk-option-group label="Fruit" disabled>
        <gk-option value="a">A</gk-option>
      </gk-option-group>`,
    );
    expect(el.label).toBe("Fruit");
    expect(el.disabled).toBe(true);
    expect(el.hasAttribute("disabled")).toBe(true);
  });
});
