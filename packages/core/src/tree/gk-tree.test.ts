import { describe, it, expect, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-tree.js";
import type { GkTree, GkTreeNode } from "./gk-tree.js";

const data: GkTreeNode[] = [
  {
    key: "fruit",
    label: "Fruit",
    children: [
      { key: "apple", label: "Apple" },
      { key: "pear", label: "Pear", disabled: true },
    ],
  },
  { key: "veg", label: "Vegetable", children: [{ key: "carrot", label: "Carrot" }] },
];

function q(el: GkTree, selector: string) {
  return el.shadowRoot?.querySelector(selector) as HTMLElement | null;
}

function qa(el: GkTree, selector: string) {
  return Array.from(el.shadowRoot?.querySelectorAll(selector) ?? []) as HTMLElement[];
}

async function make(extra: Partial<GkTree> = {}) {
  const el = await fixture<GkTree>(html`<gk-tree></gk-tree>`);
  el.data = data;
  Object.assign(el, extra);
  await el.updateComplete;
  return el;
}

describe("gk-tree", () => {
  it("renders root labels and hides children until expanded", async () => {
    const el = await make();
    expect(qa(el, "[part='label']").map((n) => n.textContent?.trim())).toEqual([
      "Fruit",
      "Vegetable",
    ]);
  });

  it("expands a node and emits expand-change", async () => {
    const el = await make();
    const spy = vi.fn();
    el.addEventListener("expand-change", spy);
    (q(el, "[part='switcher']") as HTMLButtonElement).click();
    await el.updateComplete;
    expect(el.expandedKeys).toEqual(["fruit"]);
    expect(qa(el, "[part='label']").map((n) => n.textContent?.trim())).toContain("Apple");
    expect((spy.mock.calls[0][0] as CustomEvent).detail).toMatchObject({
      key: "fruit",
      expanded: true,
    });
  });

  it("default-expand-all opens every branch", async () => {
    const el = await make({ defaultExpandAll: true });
    expect(qa(el, "[part='label']").map((n) => n.textContent?.trim())).toEqual([
      "Fruit",
      "Apple",
      "Pear",
      "Vegetable",
      "Carrot",
    ]);
  });

  it("selects a node and emits select", async () => {
    const el = await make({ defaultExpandAll: true });
    const spy = vi.fn();
    el.addEventListener("select", spy);
    qa(el, "[part='label']")[1].click();
    await el.updateComplete;
    expect(el.selectedKey).toBe("apple");
    expect((spy.mock.calls[0][0] as CustomEvent).detail.key).toBe("apple");
  });

  it("does not select a disabled node", async () => {
    const el = await make({ defaultExpandAll: true });
    const spy = vi.fn();
    el.addEventListener("select", spy);
    qa(el, "[part='label']").find((n) => n.textContent?.trim() === "Pear")!.click();
    await el.updateComplete;
    expect(spy).not.toHaveBeenCalled();
    expect(el.selectedKey).toBe("");
  });

  it("checking a parent checks enabled children", async () => {
    const el = await make({ checkable: true, defaultExpandAll: true });
    const spy = vi.fn();
    el.addEventListener("check-change", spy);
    const fruit = qa(el, "gk-checkbox")[0] as HTMLElement & { checked: boolean };
    fruit.dispatchEvent(
      new CustomEvent("change", { detail: { checked: true }, bubbles: true, composed: true }),
    );
    await el.updateComplete;
    expect(el.checkedKeys).toEqual(["fruit", "apple"]);
    expect((spy.mock.calls[0][0] as CustomEvent).detail.checkedKeys).toEqual(["fruit", "apple"]);
  });

  it("a partially checked parent is indeterminate", async () => {
    const el = await make({
      checkable: true,
      defaultExpandAll: true,
      checkedKeys: ["apple"],
    });
    const fruit = qa(el, "gk-checkbox")[0] as HTMLElement & { indeterminate: boolean };
    expect(fruit.indeterminate).toBe(true);
  });
});
