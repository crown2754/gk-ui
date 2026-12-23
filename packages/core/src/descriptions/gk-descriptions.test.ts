import { describe, it, expect } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-descriptions-item.js";
import "./gk-descriptions.js";
import type { GkDescriptionsItem } from "./gk-descriptions-item.js";
import type { GkDescriptions } from "./gk-descriptions.js";

const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

async function settle(el: GkDescriptions) {
  await el.updateComplete;
  await tick();
  const kids = [...el.querySelectorAll("gk-descriptions-item")] as GkDescriptionsItem[];
  await Promise.all(kids.map((kid) => kid.updateComplete));
  await el.updateComplete;
  await tick();
}

const items = (el: GkDescriptions) =>
  [...el.querySelectorAll("gk-descriptions-item")] as GkDescriptionsItem[];
const part = (el: Element, name: string) =>
  el.shadowRoot!.querySelector(`[part='${name}']`) as HTMLElement | null;
const spans = (el: GkDescriptions) => items(el).map((i) => i.style.gridColumn);

async function basic(attrs: Record<string, string> = {}) {
  const el = await fixture<GkDescriptions>(
    html`<gk-descriptions>
      <gk-descriptions-item label="Name">Ada</gk-descriptions-item>
      <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
      <gk-descriptions-item label="City">London</gk-descriptions-item>
      <gk-descriptions-item label="Team">Core</gk-descriptions-item>
    </gk-descriptions>`,
  );
  for (const [name, val] of Object.entries(attrs)) el.setAttribute(name, val);
  await settle(el);
  return el;
}

describe("gk-descriptions", () => {
  it("has expected defaults", async () => {
    const el = await basic();
    expect(el.title).toBe("");
    expect(el.column).toBe(3);
    expect(el.bordered).toBe(false);
    expect(el.size).toBe("md");
    expect(el.layout).toBe("horizontal");
    expect(el.colon).toBe(false);
    expect(el.labelWidth).toBe("");
    expect(part(el, "header")!.hidden).toBe(true);
  });

  it("has list / listitem roles", async () => {
    const el = await basic();
    expect(el.getAttribute("role")).toBe("list");
    for (const item of items(el)) expect(item.getAttribute("role")).toBe("listitem");
  });

  it("renders the title prop and labels the list with it", async () => {
    const el = await basic({ title: "User info" });
    expect(part(el, "header")!.hidden).toBe(false);
    expect(part(el, "title")!.textContent).toContain("User info");
    expect(el.getAttribute("aria-label")).toBe("User info");
  });

  it("does not override an author-supplied aria-label", async () => {
    const el = await basic({ "aria-label": "Custom" });
    el.title = "Ignored";
    await settle(el);
    expect(el.getAttribute("aria-label")).toBe("Custom");
  });

  it("renders the title slot and extra slot", async () => {
    const el = await fixture<GkDescriptions>(
      html`<gk-descriptions title="Prop title">
        <span slot="title">Slot title</span>
        <button slot="extra">Edit</button>
        <gk-descriptions-item label="A">1</gk-descriptions-item>
      </gk-descriptions>`,
    );
    await settle(el);
    expect(part(el, "header")!.hidden).toBe(false);
    expect(part(el, "extra")!.hidden).toBe(false);
    const titleSlot = part(el, "title")!.querySelector("slot") as HTMLSlotElement;
    expect(titleSlot.assignedNodes()[0]).toBe(el.querySelector("[slot='title']"));
    const extraSlot = part(el, "extra")!.querySelector("slot") as HTMLSlotElement;
    expect(extraSlot.assignedNodes()[0]).toBe(el.querySelector("[slot='extra']"));
  });

  it("hides the extra wrapper when there is no extra content", async () => {
    const el = await basic({ title: "T" });
    expect(part(el, "extra")!.hidden).toBe(true);
  });

  it("passes the column count as a CSS variable and coerces strings", async () => {
    const el = await basic({ column: "2" });
    expect(part(el, "grid")!.getAttribute("style")).toContain("--_columns: 2");
    expect(el.columnCount).toBe(2);
  });

  it("clamps column to a minimum of 1 and falls back for invalid values", async () => {
    const el = await basic({ column: "0" });
    expect(el.columnCount).toBe(1);
    expect(part(el, "grid")!.getAttribute("style")).toContain("--_columns: 1");
    el.setAttribute("column", "abc");
    await settle(el);
    expect(el.columnCount).toBe(3);
    el.setAttribute("column", "-4");
    await settle(el);
    expect(el.columnCount).toBe(1);
  });

  it("gives each item grid-column span 1 by default", async () => {
    const el = await basic();
    expect(spans(el)).toEqual(["span 1", "span 1", "span 1", "span 1"]);
  });

  it("applies span and clamps it to the column count", async () => {
    const el = await fixture<GkDescriptions>(
      html`<gk-descriptions column="3">
        <gk-descriptions-item label="A" span="2">1</gk-descriptions-item>
        <gk-descriptions-item label="B" span="9">2</gk-descriptions-item>
        <gk-descriptions-item label="C" span="0">3</gk-descriptions-item>
        <gk-descriptions-item label="D" span="-2">4</gk-descriptions-item>
      </gk-descriptions>`,
    );
    await settle(el);
    expect(spans(el)).toEqual(["span 2", "span 3", "span 1", "span 1"]);
    expect(items(el)[2].resolvedSpan).toBe(1);
  });

  it("re-syncs when an item's span or the column changes", async () => {
    const el = await basic();
    items(el)[0].span = 2;
    await settle(el);
    expect(spans(el)[0]).toBe("span 2");
    el.column = 2;
    items(el)[1].span = 3;
    await settle(el);
    expect(spans(el)[1]).toBe("span 2");
  });

  it("reflects bordered, size, layout and colon", async () => {
    const el = await basic({ bordered: "", size: "lg", layout: "vertical", colon: "" });
    expect(el.bordered).toBe(true);
    expect(el.hasAttribute("bordered")).toBe(true);
    expect(el.getAttribute("size")).toBe("lg");
    expect(el.getAttribute("layout")).toBe("vertical");
    expect(el.hasAttribute("colon")).toBe(true);
    el.bordered = false;
    el.size = "sm";
    el.layout = "horizontal";
    el.colon = false;
    await settle(el);
    expect(el.hasAttribute("bordered")).toBe(false);
    expect(el.getAttribute("size")).toBe("sm");
    expect(el.getAttribute("layout")).toBe("horizontal");
    expect(el.hasAttribute("colon")).toBe(false);
  });

  it("reflects default size and layout", async () => {
    const el = await basic();
    expect(el.getAttribute("size")).toBe("md");
    expect(el.getAttribute("layout")).toBe("horizontal");
  });

  it("sets the label width variable in horizontal layout only", async () => {
    const el = await basic({ "label-width": "120px" });
    expect(el.labelWidth).toBe("120px");
    expect(part(el, "grid")!.getAttribute("style")).toContain("--_label-width: 120px");
    el.layout = "vertical";
    await settle(el);
    expect(part(el, "grid")!.getAttribute("style")).not.toContain("--_label-width");
  });

  it("omits the label width variable by default", async () => {
    const el = await basic();
    expect(part(el, "grid")!.getAttribute("style")).not.toContain("--_label-width");
  });

  it("stretches the last item of each row in bordered mode", async () => {
    const el = await basic({ bordered: "", column: "3" });
    // 4 items, 3 columns: row 1 = A B C, row 2 = D (fills the row)
    expect(spans(el)).toEqual(["span 1", "span 1", "span 1", "span 3"]);
    const el2 = await fixture<GkDescriptions>(
      html`<gk-descriptions bordered column="3">
        <gk-descriptions-item label="A" span="2">1</gk-descriptions-item>
        <gk-descriptions-item label="B" span="2">2</gk-descriptions-item>
        <gk-descriptions-item label="C">3</gk-descriptions-item>
      </gk-descriptions>`,
    );
    await settle(el2);
    expect(spans(el2)).toEqual(["span 3", "span 2", "span 1"]);
  });

  it("handles dynamically added and removed items", async () => {
    const el = await basic({ column: "2" });
    const added = document.createElement("gk-descriptions-item") as GkDescriptionsItem;
    added.label = "New";
    added.span = 2;
    el.appendChild(added);
    await settle(el);
    expect(items(el)).toHaveLength(5);
    expect(added.style.gridColumn).toBe("span 2");
    expect(added.getAttribute("role")).toBe("listitem");
    added.remove();
    await settle(el);
    expect(items(el)).toHaveLength(4);
    expect(spans(el)).toEqual(["span 1", "span 1", "span 1", "span 1"]);
  });

  it("ignores non-item children when syncing", async () => {
    const el = await basic();
    const div = document.createElement("div");
    el.appendChild(div);
    await settle(el);
    expect(div.style.gridColumn).toBe("");
  });
});
