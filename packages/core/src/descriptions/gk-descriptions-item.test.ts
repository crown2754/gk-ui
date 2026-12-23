import { describe, it, expect } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-descriptions-item.js";
import type { GkDescriptionsItem } from "./gk-descriptions-item.js";

const part = (el: Element, name: string) =>
  el.shadowRoot!.querySelector(`[part='${name}']`) as HTMLElement | null;
describe("gk-descriptions-item", () => {
  it("has expected defaults", async () => {
    const item = await fixture<GkDescriptionsItem>(
      html`<gk-descriptions-item>Value</gk-descriptions-item>`,
    );
    expect(item.label).toBe("");
    expect(item.span).toBe(1);
    expect(item.getAttribute("role")).toBe("listitem");
    expect(part(item, "label")!.hidden).toBe(true);
  });

  it("renders the label prop and default slot value", async () => {
    const item = await fixture<GkDescriptionsItem>(
      html`<gk-descriptions-item label="Name">Ada</gk-descriptions-item>`,
    );
    expect(part(item, "label")!.hidden).toBe(false);
    expect(part(item, "label")!.textContent).toContain("Name");
    const slot = part(item, "value")!.querySelector("slot") as HTMLSlotElement;
    expect(slot.assignedNodes()[0].textContent).toBe("Ada");
  });

  it("renders the label slot in place of the label prop", async () => {
    const item = await fixture<GkDescriptionsItem>(
      html`<gk-descriptions-item label="Prop"
        ><b slot="label">Slot label</b>Value</gk-descriptions-item
      >`,
    );
    await item.updateComplete;
    expect(part(item, "label")!.hidden).toBe(false);
    const slot = part(item, "label")!.querySelector("slot") as HTMLSlotElement;
    expect(slot.assignedNodes()[0]).toBe(item.querySelector("[slot='label']"));
  });

  it("shows nothing for an empty value", async () => {
    const item = await fixture<GkDescriptionsItem>(
      html`<gk-descriptions-item label="Empty"></gk-descriptions-item>`,
    );
    const slot = part(item, "value")!.querySelector("slot") as HTMLSlotElement;
    expect(slot.assignedNodes()).toHaveLength(0);
    expect(part(item, "value")!.textContent!.trim()).toBe("");
  });

  it("coerces string span attributes", async () => {
    const item = await fixture<GkDescriptionsItem>(
      html`<gk-descriptions-item span="2"></gk-descriptions-item>`,
    );
    expect(item.span).toBe(2);
    expect(item.resolvedSpan).toBe(2);
    item.setAttribute("span", "nope");
    expect(item.resolvedSpan).toBe(1);
    item.span = 0;
    expect(item.resolvedSpan).toBe(1);
    item.span = 2.9;
    expect(item.resolvedSpan).toBe(2);
  });
});
