import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-notification.js";
import type {
  GkNotification,
  GkNotificationCloseDetail,
} from "./gk-notification.js";

const base = (el: GkNotification) =>
  el.shadowRoot!.querySelector("[part='base']") as HTMLElement;

describe("gk-notification", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("has sensible defaults", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification></gk-notification>`,
    );
    expect(el.title).toBe("");
    expect(el.message).toBe("");
    expect(el.type).toBe("");
    expect(el.duration).toBe(4500);
    expect(el.closable).toBe(false);
  });

  it("reflects type and closable", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification type="success" closable></gk-notification>`,
    );
    expect(el.type).toBe("success");
    expect(el.closable).toBe(true);
    expect(el.getAttribute("type")).toBe("success");
    el.type = "danger";
    await el.updateComplete;
    expect(el.getAttribute("type")).toBe("danger");
  });

  it("renders title and message", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification
        title="Saved"
        message="Your changes are live"
      ></gk-notification>`,
    );
    expect(
      el.shadowRoot!.querySelector("[part='title']")?.textContent?.trim(),
    ).toBe("Saved");
    expect(
      el.shadowRoot!.querySelector("[part='content']")?.textContent?.trim(),
    ).toBe("Your changes are live");
  });

  it("omits the title part when there is no title", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification message="Only text"></gk-notification>`,
    );
    expect(el.shadowRoot!.querySelector("[part='title']")).toBeNull();
  });

  it("renders slotted rich content in the default slot", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification message="fallback">
        <strong id="rich">Rich</strong> body
      </gk-notification>`,
    );
    const slot = el.shadowRoot!.querySelector(
      "[part='content'] slot",
    ) as HTMLSlotElement;
    expect(slot).not.toBeNull();
    const assigned = slot.assignedElements({ flatten: true });
    expect(assigned.map((n) => n.id)).toContain("rich");
  });

  it.each([
    ["", "status", "polite"],
    ["info", "status", "polite"],
    ["success", "status", "polite"],
    ["warning", "alert", "assertive"],
    ["danger", "alert", "assertive"],
  ] as const)("type %j uses role=%s", async (type, role, live) => {
    const el = await fixture<GkNotification>(
      html`<gk-notification type=${type}></gk-notification>`,
    );
    expect(base(el).getAttribute("role")).toBe(role);
    expect(base(el).getAttribute("aria-live")).toBe(live);
  });

  it("shows an icon only for typed notifications", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification></gk-notification>`,
    );
    const icon = el.shadowRoot!.querySelector("[part='icon']") as HTMLElement;
    expect(icon.hidden).toBe(true);
    expect(icon.querySelector("svg")).toBeNull();
    el.type = "info";
    await el.updateComplete;
    expect(icon.hidden).toBe(false);
    expect(icon.querySelector("svg")).not.toBeNull();
  });

  it("renders the close button only when closable", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification></gk-notification>`,
    );
    expect(el.shadowRoot!.querySelector("[part='close']")).toBeNull();
    el.closable = true;
    await el.updateComplete;
    const btn = el.shadowRoot!.querySelector("[part='close']");
    expect(btn?.getAttribute("aria-label")).toBe("Close");
  });

  it("auto-closes after the default 4500ms with reason 'timeout'", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification message="x"></gk-notification>`,
    );
    const spy = vi.fn();
    el.addEventListener("close", (e) =>
      spy((e as CustomEvent<GkNotificationCloseDetail>).detail),
    );
    vi.advanceTimersByTime(4499);
    expect(spy).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith({ reason: "timeout" });
  });

  it("honours a custom duration attribute", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification duration="1000"></gk-notification>`,
    );
    const spy = vi.fn();
    el.addEventListener("close", spy);
    vi.advanceTimersByTime(999);
    expect(spy).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("coerces a string duration with Number()", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification></gk-notification>`,
    );
    const spy = vi.fn();
    el.addEventListener("close", spy);
    (el as unknown as { duration: string }).duration = "300";
    await el.updateComplete;
    vi.advanceTimersByTime(300);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("duration 0 is sticky", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification duration="0"></gk-notification>`,
    );
    const spy = vi.fn();
    el.addEventListener("close", spy);
    vi.advanceTimersByTime(60_000);
    expect(spy).not.toHaveBeenCalled();
    expect(el.isConnected).toBe(true);
  });

  it("restarts the countdown when duration changes", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification duration="1000"></gk-notification>`,
    );
    const spy = vi.fn();
    el.addEventListener("close", spy);
    vi.advanceTimersByTime(800);
    el.duration = 2000;
    await el.updateComplete;
    vi.advanceTimersByTime(1999);
    expect(spy).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("pauses the timer on hover and resumes on leave", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification duration="1000"></gk-notification>`,
    );
    const spy = vi.fn();
    el.addEventListener("close", spy);
    vi.advanceTimersByTime(600);
    el.dispatchEvent(new MouseEvent("mouseenter"));
    vi.advanceTimersByTime(10_000);
    expect(spy).not.toHaveBeenCalled();
    el.dispatchEvent(new MouseEvent("mouseleave"));
    vi.advanceTimersByTime(399);
    expect(spy).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("pauses while focus is within and resumes on focusout", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification duration="1000" closable></gk-notification>`,
    );
    const spy = vi.fn();
    el.addEventListener("close", spy);
    el.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    vi.advanceTimersByTime(5000);
    expect(spy).not.toHaveBeenCalled();
    el.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
    vi.advanceTimersByTime(1000);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("stays paused while the pointer is still over after focus leaves", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification duration="1000"></gk-notification>`,
    );
    const spy = vi.fn();
    el.addEventListener("close", spy);
    el.dispatchEvent(new MouseEvent("mouseenter"));
    el.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    el.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
    vi.advanceTimersByTime(5000);
    expect(spy).not.toHaveBeenCalled();
    el.dispatchEvent(new MouseEvent("mouseleave"));
    vi.advanceTimersByTime(1000);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("close button closes with reason 'close-button'", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification closable duration="0"></gk-notification>`,
    );
    const spy = vi.fn();
    el.addEventListener("close", (e) =>
      spy((e as CustomEvent<GkNotificationCloseDetail>).detail),
    );
    (el.shadowRoot!.querySelector("[part='close']") as HTMLElement).click();
    expect(spy).toHaveBeenCalledWith({ reason: "close-button" });
  });

  it("close() defaults to reason 'api'", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification duration="0"></gk-notification>`,
    );
    const spy = vi.fn();
    el.addEventListener("close", (e) =>
      spy((e as CustomEvent<GkNotificationCloseDetail>).detail),
    );
    el.close();
    expect(spy).toHaveBeenCalledWith({ reason: "api" });
  });

  it("close event bubbles, is composed and is not cancelable", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification duration="0"></gk-notification>`,
    );
    let event: Event | undefined;
    document.body.addEventListener("close", (e) => (event = e), { once: true });
    el.close();
    expect(event?.bubbles).toBe(true);
    expect(event?.composed).toBe(true);
    expect(event?.cancelable).toBe(false);
  });

  it("fires close only once", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification duration="500" closable></gk-notification>`,
    );
    const spy = vi.fn();
    el.addEventListener("close", spy);
    el.close("api");
    el.close("api");
    vi.advanceTimersByTime(5000);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("plays a leave animation, then removes itself", async () => {
    const el = await fixture<GkNotification>(
      html`<gk-notification duration="0"></gk-notification>`,
    );
    el.close();
    expect(el.hasAttribute("leaving")).toBe(true);
    expect(el.isConnected).toBe(true);
    vi.advanceTimersByTime(200);
    expect(el.isConnected).toBe(false);
  });

  it("removes itself immediately under prefers-reduced-motion", async () => {
    const original = window.matchMedia;
    window.matchMedia = ((query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent: () => false,
      onchange: null,
    })) as unknown as typeof window.matchMedia;
    try {
      const el = await fixture<GkNotification>(
        html`<gk-notification duration="0"></gk-notification>`,
      );
      el.close();
      expect(el.isConnected).toBe(false);
    } finally {
      window.matchMedia = original;
    }
  });
});
