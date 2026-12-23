import { afterEach, describe, expect, it, vi } from "vitest";
import { fixture, fixtureCleanup, html } from "@open-wc/testing";
import "./gk-popover.js";
import type { GkPopover } from "./gk-popover.js";

function panels() {
  return Array.from(document.querySelectorAll<HTMLElement>(".gk-popover-panel"));
}

function panel() {
  return document.querySelector<HTMLElement>(".gk-popover-panel");
}

function enter(el: HTMLElement) {
  el.dispatchEvent(new MouseEvent("mouseenter"));
}

function leave(el: HTMLElement) {
  el.dispatchEvent(new MouseEvent("mouseleave"));
}

function keydown(key: string) {
  document.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
}

async function make(template: ReturnType<typeof html>) {
  return fixture<GkPopover>(template);
}

function recordEvents(el: HTMLElement) {
  const events: boolean[] = [];
  el.addEventListener("open-change", (e) => {
    events.push((e as CustomEvent<{ open: boolean }>).detail.open);
  });
  return events;
}

afterEach(() => {
  vi.useRealTimers();
  fixtureCleanup();
  panels().forEach((node) => node.remove());
  document.getElementById("gk-popover-styles")?.remove();
});

describe("gk-popover", () => {
  it("has the documented defaults", async () => {
    const el = await make(
      html`<gk-popover content="Hi"><button>Trigger</button></gk-popover>`,
    );
    expect(el.heading).toBe("");
    expect(el.content).toBe("Hi");
    expect(el.placement).toBe("bottom");
    expect(el.trigger).toBe("click");
    expect(el.open).toBe(false);
    expect(el.disabled).toBe(false);
    expect(el.arrow).toBe(true);
    expect(el.width).toBe("");
    expect(el.offset).toBe(8);
    expect(el.delay).toBe(100);
    expect(el.hideDelay).toBe(100);
    expect(el.closeOnOutside).toBe(true);
    expect(panel()).toBeNull();
  });

  it("parses numeric attributes", async () => {
    const el = await make(
      html`<gk-popover delay="250" hide-delay="40" offset="12"
        ><button>T</button></gk-popover
      >`,
    );
    expect(el.delay).toBe(250);
    expect(el.hideDelay).toBe(40);
    expect(el.offset).toBe(12);
  });

  it("toggles on click and fires open-change", async () => {
    const el = await make(
      html`<gk-popover content="Body"><button>T</button></gk-popover>`,
    );
    const events = recordEvents(el);
    el.querySelector("button")!.click();
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(panel()).not.toBeNull();
    expect(panel()!.textContent).toContain("Body");
    el.querySelector("button")!.click();
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(panel()).toBeNull();
    expect(events).toEqual([true, false]);
  });

  it("open-change bubbles and is composed", async () => {
    const el = await make(
      html`<gk-popover content="Body"><button>T</button></gk-popover>`,
    );
    let received: CustomEvent | undefined;
    document.addEventListener(
      "open-change",
      (e) => {
        received = e as CustomEvent;
      },
      { once: true },
    );
    el.querySelector("button")!.click();
    expect(received?.bubbles).toBe(true);
    expect(received?.composed).toBe(true);
    expect(received?.detail).toEqual({ open: true });
  });

  it("closes on outside click but not on clicks inside or on the trigger", async () => {
    const el = await make(
      html`<gk-popover content="Body"><button>T</button></gk-popover>`,
    );
    const events = recordEvents(el);
    el.open = true;
    await el.updateComplete;
    panel()!.click();
    expect(el.open).toBe(true);
    document.body.click();
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(events).toEqual([false]);
  });

  it("stays open on outside click when closeOnOutside is false", async () => {
    const el = await make(
      html`<gk-popover content="Body" .closeOnOutside=${false}
        ><button>T</button></gk-popover
      >`,
    );
    el.open = true;
    await el.updateComplete;
    document.body.click();
    await el.updateComplete;
    expect(el.open).toBe(true);
  });

  it("closes on Escape and returns focus to the trigger (click)", async () => {
    const el = await make(
      html`<gk-popover content="Body"><button>T</button></gk-popover>`,
    );
    const button = el.querySelector("button")!;
    const events = recordEvents(el);
    button.click();
    await el.updateComplete;
    keydown("Escape");
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(panel()).toBeNull();
    expect(document.activeElement).toBe(button);
    expect(events).toEqual([true, false]);
  });

  it("moves focus into the panel only when it has a focusable element", async () => {
    const el = await make(
      html`<gk-popover>
        <button id="t">T</button>
        <div slot="content"><input id="field" /></div>
      </gk-popover>`,
    );
    el.querySelector<HTMLElement>("#t")!.click();
    await el.updateComplete;
    expect(document.activeElement?.id).toBe("field");

    const plain = await make(
      html`<gk-popover content="no focusables"><button id="p">P</button></gk-popover>`,
    );
    const button = plain.querySelector<HTMLElement>("#p")!;
    button.focus();
    button.click();
    await plain.updateComplete;
    expect(document.activeElement).toBe(button);
  });

  it("hover trigger opens after delay and closes after hideDelay", async () => {
    vi.useFakeTimers();
    const el = await make(
      html`<gk-popover trigger="hover" content="Hi" delay="200" hide-delay="300"
        ><button>T</button></gk-popover
      >`,
    );
    const events = recordEvents(el);
    enter(el);
    vi.advanceTimersByTime(199);
    expect(el.open).toBe(false);
    vi.advanceTimersByTime(1);
    expect(el.open).toBe(true);
    await el.updateComplete;
    expect(panel()).not.toBeNull();
    leave(el);
    vi.advanceTimersByTime(299);
    expect(el.open).toBe(true);
    vi.advanceTimersByTime(1);
    expect(el.open).toBe(false);
    await el.updateComplete;
    expect(panel()).toBeNull();
    expect(events).toEqual([true, false]);
  });

  it("hover: entering the panel keeps it open, leaving it closes", async () => {
    vi.useFakeTimers();
    const el = await make(
      html`<gk-popover trigger="hover" content="Hi"><button>T</button></gk-popover>`,
    );
    enter(el);
    vi.advanceTimersByTime(100);
    await el.updateComplete;
    leave(el);
    enter(panel()!);
    vi.advanceTimersByTime(500);
    expect(el.open).toBe(true);
    leave(panel()!);
    vi.advanceTimersByTime(100);
    expect(el.open).toBe(false);
  });

  it("hover: a quick leave cancels a pending show", async () => {
    vi.useFakeTimers();
    const el = await make(
      html`<gk-popover trigger="hover" content="Hi"><button>T</button></gk-popover>`,
    );
    enter(el);
    vi.advanceTimersByTime(50);
    leave(el);
    vi.advanceTimersByTime(500);
    expect(el.open).toBe(false);
  });

  it("hover trigger ignores click and focus", async () => {
    vi.useFakeTimers();
    const el = await make(
      html`<gk-popover trigger="hover" content="Hi"><button>T</button></gk-popover>`,
    );
    el.querySelector("button")!.click();
    el.dispatchEvent(new FocusEvent("focusin"));
    vi.advanceTimersByTime(500);
    expect(el.open).toBe(false);
  });

  it("focus trigger opens on focusin and closes on focusout", async () => {
    vi.useFakeTimers();
    const el = await make(
      html`<gk-popover trigger="focus" content="Hi" delay="0" hide-delay="0"
        ><button>T</button></gk-popover
      >`,
    );
    el.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    expect(el.open).toBe(true);
    el.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
    expect(el.open).toBe(false);
  });

  it("focus trigger stays open when focus moves into the panel", async () => {
    vi.useFakeTimers();
    const el = await make(
      html`<gk-popover trigger="focus" delay="0" hide-delay="0">
        <button>T</button>
        <div slot="content"><input id="f" /></div>
      </gk-popover>`,
    );
    el.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    await el.updateComplete;
    const input = panel()!.querySelector("input")!;
    el.dispatchEvent(
      new FocusEvent("focusout", { bubbles: true, relatedTarget: input }),
    );
    expect(el.open).toBe(true);
  });

  it("manual trigger ignores user interaction but Escape still requests close", async () => {
    vi.useFakeTimers();
    const el = await make(
      html`<gk-popover trigger="manual" content="Hi"><button>T</button></gk-popover>`,
    );
    const events = recordEvents(el);
    el.querySelector("button")!.click();
    enter(el);
    el.dispatchEvent(new FocusEvent("focusin"));
    vi.advanceTimersByTime(500);
    expect(el.open).toBe(false);
    el.open = true;
    await el.updateComplete;
    expect(panel()).not.toBeNull();
    document.body.click();
    await el.updateComplete;
    expect(el.open).toBe(true);
    keydown("Escape");
    expect(el.open).toBe(false);
    expect(events).toEqual([false]);
  });

  it("does not fire open-change for programmatic open", async () => {
    const el = await make(
      html`<gk-popover content="Hi"><button>T</button></gk-popover>`,
    );
    const events = recordEvents(el);
    el.open = true;
    await el.updateComplete;
    el.open = false;
    await el.updateComplete;
    expect(events).toEqual([]);
  });

  it("disabled prevents opening and hides an open panel", async () => {
    const el = await make(
      html`<gk-popover content="Hi" disabled><button>T</button></gk-popover>`,
    );
    const events = recordEvents(el);
    el.querySelector("button")!.click();
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(events).toEqual([]);

    el.disabled = false;
    el.open = true;
    await el.updateComplete;
    expect(panel()).not.toBeNull();
    el.disabled = true;
    await el.updateComplete;
    expect(panel()).toBeNull();
  });

  it("renders the heading prop and wires aria-labelledby", async () => {
    const el = await make(
      html`<gk-popover heading="Title" content="Body" open
        ><button>T</button></gk-popover
      >`,
    );
    const p = panel()!;
    expect(p.getAttribute("role")).toBe("dialog");
    const headingEl = p.querySelector<HTMLElement>(".gk-popover-panel__heading")!;
    expect(headingEl.textContent).toBe("Title");
    expect(headingEl.hidden).toBe(false);
    expect(p.getAttribute("aria-labelledby")).toBe(headingEl.id);
    expect(document.getElementById(headingEl.id)).toBe(headingEl);
    el.heading = "";
    await el.updateComplete;
    expect(panel()!.hasAttribute("aria-labelledby")).toBe(false);
    expect(
      panel()!.querySelector<HTMLElement>(".gk-popover-panel__heading")!.hidden,
    ).toBe(true);
  });

  it("updates the heading and content text while open", async () => {
    const el = await make(
      html`<gk-popover heading="A" content="B" open><button>T</button></gk-popover>`,
    );
    el.heading = "A2";
    el.content = "B2";
    await el.updateComplete;
    expect(panel()!.querySelector(".gk-popover-panel__heading")!.textContent).toBe(
      "A2",
    );
    expect(panel()!.querySelector(".gk-popover-panel__body")!.textContent).toBe(
      "B2",
    );
  });

  it("sets aria-haspopup/aria-expanded/aria-controls on the trigger", async () => {
    const el = await make(
      html`<gk-popover content="Hi"><button>T</button></gk-popover>`,
    );
    const button = el.querySelector("button")!;
    expect(button.getAttribute("aria-haspopup")).toBe("dialog");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(button.hasAttribute("aria-controls")).toBe(false);
    button.click();
    await el.updateComplete;
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(button.getAttribute("aria-controls")).toBe(panel()!.id);
    button.click();
    await el.updateComplete;
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(button.hasAttribute("aria-controls")).toBe(false);
  });

  it("uses the content prop when there is no content slot", async () => {
    await make(
      html`<gk-popover content="Plain" open><button>T</button></gk-popover>`,
    );
    expect(panel()!.querySelector(".gk-popover-panel__body")!.textContent).toBe(
      "Plain",
    );
  });

  it("slotted content overrides the content prop", async () => {
    await make(
      html`<gk-popover content="Plain" open>
        <button>T</button>
        <div slot="content" id="rich"><strong>Rich</strong></div>
      </gk-popover>`,
    );
    const body = panel()!.querySelector(".gk-popover-panel__body")!;
    expect(body.querySelector("#rich")).not.toBeNull();
    expect(body.textContent).not.toContain("Plain");
  });

  it("moves slotted nodes into the panel and restores them on close", async () => {
    const el = await make(
      html`<gk-popover heading="H">
        <button id="t">T</button>
        <span slot="heading" id="h">Rich title</span>
        <div slot="content" id="c">Body</div>
        <div slot="footer" id="f"><button id="ok">OK</button></div>
      </gk-popover>`,
    );
    const content = el.querySelector("#c")!;
    const heading = el.querySelector("#h")!;
    const footer = el.querySelector("#f")!;
    const ok = el.querySelector<HTMLButtonElement>("#ok")!;
    const onClick = vi.fn();
    ok.addEventListener("click", onClick);
    const originalOrder = Array.from(el.children);

    el.open = true;
    await el.updateComplete;
    const p = panel()!;
    // Same node identity — moved, not cloned.
    expect(p.querySelector(".gk-popover-panel__body")!.contains(content)).toBe(true);
    expect(p.querySelector(".gk-popover-panel__heading")!.contains(heading)).toBe(true);
    expect(p.querySelector(".gk-popover-panel__footer")!.contains(footer)).toBe(true);
    expect(p.querySelector<HTMLElement>(".gk-popover-panel__footer")!.hidden).toBe(
      false,
    );
    expect(el.contains(content)).toBe(false);
    // Rich heading overrides the heading prop.
    expect(p.querySelector(".gk-popover-panel__heading")!.textContent).toContain(
      "Rich title",
    );
    expect(p.querySelector(".gk-popover-panel__heading")!.textContent).not.toContain(
      "H\n",
    );
    // Listeners keep working while moved.
    ok.click();
    expect(onClick).toHaveBeenCalledTimes(1);

    el.open = false;
    await el.updateComplete;
    expect(panel()).toBeNull();
    expect(Array.from(el.children)).toEqual(originalOrder);
    expect(el.querySelector("#c")).toBe(content);
    expect(el.querySelector("#h")).toBe(heading);
    expect(el.querySelector("#f")).toBe(footer);
    expect(content.getAttribute("slot")).toBe("content");
    // No stray marker comments left behind.
    const comments = Array.from(el.childNodes).filter(
      (n) => n.nodeType === Node.COMMENT_NODE,
    );
    // Lit's own render comments live in the shadow root, not the light DOM.
    expect(comments).toHaveLength(0);
    ok.click();
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("restores slotted nodes in their original position among siblings", async () => {
    const el = await make(
      html`<gk-popover>
        <button id="t">T</button>
        <div slot="content" id="c1">One</div>
        <i id="between"></i>
        <div slot="footer" id="f1">Foot</div>
      </gk-popover>`,
    );
    const before = Array.from(el.children).map((c) => c.id);
    el.open = true;
    await el.updateComplete;
    expect(Array.from(el.children).map((c) => c.id)).toEqual(["t", "between"]);
    el.open = false;
    await el.updateComplete;
    expect(Array.from(el.children).map((c) => c.id)).toEqual(before);
  });

  it("restores slotted nodes when the element is disconnected while open", async () => {
    const el = await make(
      html`<gk-popover open>
        <button>T</button>
        <div slot="content" id="c">Body</div>
      </gk-popover>`,
    );
    const content = panel()!.querySelector("#c")!;
    expect(el.contains(content)).toBe(false);
    const parent = el.parentElement!;
    el.remove();
    expect(panel()).toBeNull();
    expect(el.querySelector("#c")).toBe(content);
    // Re-attaching while still open re-portals the same nodes.
    parent.appendChild(el);
    await el.updateComplete;
    expect(panel()).not.toBeNull();
    expect(panel()!.querySelector("#c")).toBe(content);
  });

  it("restores all slotted nodes when disconnected while open", async () => {
    const el = await make(
      html`<gk-popover open>
        <button>T</button>
        <span slot="heading" id="h">H</span>
        <div slot="content" id="c">Body</div>
        <div slot="footer" id="f">F</div>
      </gk-popover>`,
    );
    const ids = ["h", "c", "f"].map((id) => panel()!.querySelector(`#${id}`)!);
    expect(ids.every(Boolean)).toBe(true);
    el.remove();
    expect(Array.from(el.children).map((c) => c.id)).toEqual(["", "h", "c", "f"]);
  });

  it("hides the footer when it has no content", async () => {
    await make(
      html`<gk-popover content="x" open><button>T</button></gk-popover>`,
    );
    expect(
      panel()!.querySelector<HTMLElement>(".gk-popover-panel__footer")!.hidden,
    ).toBe(true);
  });

  it("handles nodes added and removed while open", async () => {
    const el = await make(
      html`<gk-popover open content="x"><button>T</button></gk-popover>`,
    );
    const footer = document.createElement("div");
    footer.slot = "footer";
    footer.textContent = "late";
    el.append(footer);
    // Allow slotchange to fire.
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const footerEl = panel()!.querySelector<HTMLElement>(".gk-popover-panel__footer")!;
    expect(footerEl.contains(footer)).toBe(true);
    expect(footerEl.hidden).toBe(false);
    // Removed (e.g. by a framework) while moved: nothing leaks back on close.
    footer.remove();
    el.open = false;
    await el.updateComplete;
    expect(el.contains(footer)).toBe(false);
    expect(el.childNodes.length).toBe(
      Array.from(el.childNodes).filter((n) => n.nodeType !== Node.COMMENT_NODE).length,
    );
  });

  it("removes the panel and style on disconnect", async () => {
    const el = await make(
      html`<gk-popover content="Hi" open><button>T</button></gk-popover>`,
    );
    expect(panels()).toHaveLength(1);
    expect(document.getElementById("gk-popover-styles")).not.toBeNull();
    el.remove();
    expect(panels()).toHaveLength(0);
    expect(document.getElementById("gk-popover-styles")).toBeNull();
  });

  it("shares one style element between multiple open popovers", async () => {
    const a = await make(
      html`<gk-popover content="A" open><button>A</button></gk-popover>`,
    );
    await make(html`<gk-popover content="B" open><button>B</button></gk-popover>`);
    expect(document.querySelectorAll("#gk-popover-styles")).toHaveLength(1);
    a.remove();
    expect(document.getElementById("gk-popover-styles")).not.toBeNull();
  });

  it("stops reacting to document events after disconnect", async () => {
    const el = await make(
      html`<gk-popover content="Hi" open><button>T</button></gk-popover>`,
    );
    const events = recordEvents(el);
    el.remove();
    keydown("Escape");
    document.body.click();
    expect(events).toEqual([]);
  });

  it("reflects placement and exposes the used side on the panel", async () => {
    const el = await make(
      html`<gk-popover content="Hi" placement="right" open
        ><button>T</button></gk-popover
      >`,
    );
    expect(el.getAttribute("placement")).toBe("right");
    expect(panel()!.getAttribute("data-placement")).toBe("right");
    el.placement = "left";
    await el.updateComplete;
    expect(el.getAttribute("placement")).toBe("left");
    expect(panel()!.getAttribute("data-placement")).toBe("left");
  });

  it("reflects trigger, open and disabled", async () => {
    const el = await make(
      html`<gk-popover content="Hi"><button>T</button></gk-popover>`,
    );
    el.trigger = "hover";
    el.open = true;
    el.disabled = true;
    await el.updateComplete;
    expect(el.getAttribute("trigger")).toBe("hover");
    expect(el.hasAttribute("open")).toBe(true);
    expect(el.hasAttribute("disabled")).toBe(true);
  });

  it("renders and hides the arrow", async () => {
    const el = await make(
      html`<gk-popover content="Hi" open><button>T</button></gk-popover>`,
    );
    expect(panel()!.querySelector(".gk-popover-panel__arrow")).not.toBeNull();
    el.arrow = false;
    await el.updateComplete;
    expect(panel()!.querySelector(".gk-popover-panel__arrow")).toBeNull();
    el.arrow = true;
    await el.updateComplete;
    expect(panel()!.querySelector(".gk-popover-panel__arrow")).not.toBeNull();
  });

  it("applies the width prop to the panel", async () => {
    const el = await make(
      html`<gk-popover content="Hi" width="300px" open><button>T</button></gk-popover>`,
    );
    expect(panel()!.style.width).toBe("300px");
    el.width = "";
    await el.updateComplete;
    expect(panel()!.style.width).toBe("");
  });

  it("coerces string numeric props (as Vue sets them)", async () => {
    vi.useFakeTimers();
    const el = await make(
      html`<gk-popover trigger="hover" content="Hi"><button>T</button></gk-popover>`,
    );
    (el as unknown as { delay: unknown }).delay = "250";
    (el as unknown as { hideDelay: unknown }).hideDelay = "50";
    (el as unknown as { offset: unknown }).offset = "20";
    enter(el);
    vi.advanceTimersByTime(249);
    expect(el.open).toBe(false);
    vi.advanceTimersByTime(1);
    expect(el.open).toBe(true);
    await el.updateComplete;
    leave(el);
    vi.advanceTimersByTime(49);
    expect(el.open).toBe(true);
    vi.advanceTimersByTime(1);
    expect(el.open).toBe(false);
    // Offset coerces without throwing while positioning.
    el.open = true;
    await el.updateComplete;
    expect(panel()).not.toBeNull();
  });

  it("falls back to defaults for non-numeric delay values", async () => {
    vi.useFakeTimers();
    const el = await make(
      html`<gk-popover trigger="hover" content="Hi"><button>T</button></gk-popover>`,
    );
    (el as unknown as { delay: unknown }).delay = "abc";
    enter(el);
    vi.advanceTimersByTime(100);
    expect(el.open).toBe(true);
  });
});
