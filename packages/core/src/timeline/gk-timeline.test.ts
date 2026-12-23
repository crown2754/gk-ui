import { describe, it, expect } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-timeline-item.js";
import "./gk-timeline.js";
import type { GkTimelineItem } from "./gk-timeline-item.js";
import type { GkTimeline } from "./gk-timeline.js";

const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

async function settle(el: GkTimeline) {
  await el.updateComplete;
  await tick();
  await Promise.all(items(el).map((item) => item.updateComplete));
  await el.updateComplete;
  await tick();
  await Promise.all(items(el).map((item) => item.updateComplete));
}

const items = (el: GkTimeline) => [...el.querySelectorAll("gk-timeline-item")] as GkTimelineItem[];
const lasts = (el: GkTimeline) => items(el).map((item) => item.last);
const part = (item: GkTimelineItem, name: string) =>
  item.shadowRoot!.querySelector(`[part='${name}']`) as HTMLElement | null;

async function basic() {
  const el = await fixture<GkTimeline>(
    html`<gk-timeline>
      <gk-timeline-item>One</gk-timeline-item>
      <gk-timeline-item>Two</gk-timeline-item>
      <gk-timeline-item>Three</gk-timeline-item>
    </gk-timeline>`,
  );
  await settle(el);
  return el;
}

function makeItem(text: string) {
  const item = document.createElement("gk-timeline-item") as GkTimelineItem;
  item.textContent = text;
  return item;
}

describe("gk-timeline", () => {
  it("has expected defaults and list role", async () => {
    const el = await basic();
    expect(el.reverse).toBe(false);
    expect(el.size).toBe("md");
    expect(el.getAttribute("role")).toBe("list");
    expect(el.getAttribute("size")).toBe("md");
    expect(el.hasAttribute("reverse")).toBe(false);
  });

  it("gives items the listitem role and default props", async () => {
    const el = await basic();
    for (const item of items(el)) {
      expect(item.getAttribute("role")).toBe("listitem");
      expect(item.type).toBe("default");
      expect(item.hollow).toBe(false);
      expect(item.timestamp).toBe("");
      expect(item.timestampPlacement).toBe("bottom");
    }
  });

  it("marks only the final item as last", async () => {
    const el = await basic();
    expect(lasts(el)).toEqual([false, false, true]);
    expect(items(el).map((i) => i.hasAttribute("last"))).toEqual([false, false, true]);
    expect(part(items(el)[0], "line")).not.toBeNull();
    expect(part(items(el)[2], "line")).toBeNull();
  });

  it("updates last when an item is appended", async () => {
    const el = await basic();
    el.appendChild(makeItem("Four"));
    await settle(el);
    expect(lasts(el)).toEqual([false, false, false, true]);
    expect(part(items(el)[2], "line")).not.toBeNull();
  });

  it("updates last when the final item is removed", async () => {
    const el = await basic();
    items(el)[2].remove();
    await settle(el);
    expect(lasts(el)).toEqual([false, true]);
  });

  it("updates last when an item is prepended or removed from the middle", async () => {
    const el = await basic();
    el.insertBefore(makeItem("Zero"), el.firstElementChild);
    await settle(el);
    expect(lasts(el)).toEqual([false, false, false, true]);
    items(el)[1].remove();
    await settle(el);
    expect(lasts(el)).toEqual([false, false, true]);
  });

  it("handles a single item and an empty list", async () => {
    const el = await fixture<GkTimeline>(
      html`<gk-timeline><gk-timeline-item>Only</gk-timeline-item></gk-timeline>`,
    );
    await settle(el);
    expect(lasts(el)).toEqual([true]);
    items(el)[0].remove();
    await settle(el);
    expect(lasts(el)).toEqual([]);
  });

  it("reverses the visual order and moves last to the first DOM item", async () => {
    const el = await basic();
    el.reverse = true;
    await settle(el);
    expect(el.hasAttribute("reverse")).toBe(true);
    expect(lasts(el)).toEqual([true, false, false]);
    expect(part(items(el)[0], "line")).toBeNull();
    expect(part(items(el)[2], "line")).not.toBeNull();
  });

  it("restores last when reverse is turned off", async () => {
    const el = await basic();
    el.reverse = true;
    await settle(el);
    el.reverse = false;
    await settle(el);
    expect(lasts(el)).toEqual([false, false, true]);
  });

  it("keeps last correct while reversed and items change", async () => {
    const el = await basic();
    el.reverse = true;
    await settle(el);
    el.insertBefore(makeItem("New first"), el.firstElementChild);
    await settle(el);
    expect(lasts(el)).toEqual([true, false, false, false]);
    el.appendChild(makeItem("New end"));
    await settle(el);
    expect(lasts(el)).toEqual([true, false, false, false, false]);
  });

  it("reflects size and passes it to items", async () => {
    const el = await basic();
    el.size = "sm";
    await settle(el);
    expect(el.getAttribute("size")).toBe("sm");
    for (const item of items(el)) {
      expect(item.size).toBe("sm");
      expect(item.getAttribute("size")).toBe("sm");
    }
  });
});

describe("gk-timeline-item", () => {
  it("reflects type and renders it as an attribute", async () => {
    const el = await basic();
    const [first, second] = items(el);
    expect(first.getAttribute("type")).toBe("default");
    for (const type of ["brand", "success", "warning", "danger"] as const) {
      second.type = type;
      await second.updateComplete;
      expect(second.getAttribute("type")).toBe(type);
    }
  });

  it("reflects hollow", async () => {
    const el = await basic();
    const item = items(el)[0];
    expect(item.hasAttribute("hollow")).toBe(false);
    item.hollow = true;
    await item.updateComplete;
    expect(item.hasAttribute("hollow")).toBe(true);
    item.removeAttribute("hollow");
    await item.updateComplete;
    expect(item.hollow).toBe(false);
  });

  it("renders the timestamp prop below the content by default", async () => {
    const item = await fixture<GkTimelineItem>(
      html`<gk-timeline-item timestamp="2026-01-02">Body</gk-timeline-item>`,
    );
    const stamp = part(item, "timestamp")!;
    const body = part(item, "body")!;
    expect(stamp.hidden).toBe(false);
    expect(stamp.textContent).toContain("2026-01-02");
    expect(stamp.classList.contains("bottom")).toBe(true);
    const content = part(item, "content")!;
    const order = [...content.children];
    expect(order.indexOf(body)).toBeLessThan(order.indexOf(stamp));
  });

  it("renders the timestamp above the content when placement is top", async () => {
    const item = await fixture<GkTimelineItem>(
      html`<gk-timeline-item timestamp="Today" timestamp-placement="top">Body</gk-timeline-item>`,
    );
    expect(item.timestampPlacement).toBe("top");
    expect(item.getAttribute("timestamp-placement")).toBe("top");
    const stamp = part(item, "timestamp")!;
    const body = part(item, "body")!;
    expect(stamp.classList.contains("top")).toBe(true);
    const order = [...part(item, "content")!.children];
    expect(order.indexOf(stamp)).toBeLessThan(order.indexOf(body));
    // Only one timestamp element, wherever it is placed.
    expect(item.shadowRoot!.querySelectorAll("[part='timestamp']").length).toBe(1);
  });

  it("hides the timestamp wrapper when there is no timestamp", async () => {
    const item = await fixture<GkTimelineItem>(html`<gk-timeline-item>Body</gk-timeline-item>`);
    expect(part(item, "timestamp")!.hidden).toBe(true);
  });

  it("uses the timestamp slot over the prop", async () => {
    const item = await fixture<GkTimelineItem>(
      html`<gk-timeline-item timestamp="Prop">
        Body
        <time slot="timestamp">Slot time</time>
      </gk-timeline-item>`,
    );
    await item.updateComplete;
    expect(part(item, "timestamp")!.hidden).toBe(false);
    const slot = item.shadowRoot!.querySelector("slot[name='timestamp']") as HTMLSlotElement;
    expect(slot).not.toBeNull();
    expect(slot.assignedElements().map((e) => e.textContent)).toEqual(["Slot time"]);
  });

  it("shows the timestamp wrapper for a slot without a prop", async () => {
    const item = await fixture<GkTimelineItem>(
      html`<gk-timeline-item><time slot="timestamp">09:00</time>Body</gk-timeline-item>`,
    );
    expect(part(item, "timestamp")!.hidden).toBe(false);
  });

  it("switches to a custom dot when the dot slot is used", async () => {
    const plain = await fixture<GkTimelineItem>(html`<gk-timeline-item>Body</gk-timeline-item>`);
    expect(part(plain, "dot")!.classList.contains("custom")).toBe(false);
    const custom = await fixture<GkTimelineItem>(
      html`<gk-timeline-item><span slot="dot">★</span>Body</gk-timeline-item>`,
    );
    expect(part(custom, "dot")!.classList.contains("custom")).toBe(true);
    const slot = custom.shadowRoot!.querySelector("slot[name='dot']") as HTMLSlotElement;
    expect(slot.assignedElements().map((e) => e.textContent)).toEqual(["★"]);
  });

  it("hides the body wrapper when there is no default content", async () => {
    const item = await fixture<GkTimelineItem>(
      html`<gk-timeline-item timestamp="Only time"></gk-timeline-item>`,
    );
    expect(part(item, "body")!.hidden).toBe(true);
  });

  it("marks the decorative rail as aria-hidden", async () => {
    const el = await basic();
    const rail = part(items(el)[0], "rail")!;
    expect(rail.getAttribute("aria-hidden")).toBe("true");
    expect(rail.contains(part(items(el)[0], "dot"))).toBe(true);
    expect(rail.contains(part(items(el)[0], "line"))).toBe(true);
  });

  it("keeps a user supplied role", async () => {
    const item = await fixture<GkTimelineItem>(
      html`<gk-timeline-item role="presentation">Body</gk-timeline-item>`,
    );
    expect(item.getAttribute("role")).toBe("presentation");
  });
});
