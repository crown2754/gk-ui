import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-notification-provider.js";
import {
  getTopNotificationProvider,
  type GkNotificationProvider,
} from "./gk-notification-provider.js";
import type { GkNotification } from "./gk-notification.js";
import { gkNotification } from "./gk-notification-api.js";

function cleanup() {
  document
    .querySelectorAll("gk-notification-provider")
    .forEach((n) => n.remove());
  document
    .querySelectorAll(".gk-notification-container")
    .forEach((n) => n.remove());
}

const cards = (selector = ".gk-notification-container") =>
  [...document.querySelectorAll(`${selector} gk-notification`)] as GkNotification[];

/** Let freshly created cards render (auto-close timers start after first update). */
const settle = () => Promise.all(cards().map((c) => c.updateComplete));

describe("gk-notification-provider", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    cleanup();
  });
  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it("defaults placement top-right and limit 0", async () => {
    const el = await fixture<GkNotificationProvider>(
      html`<gk-notification-provider></gk-notification-provider>`,
    );
    expect(el.placement).toBe("top-right");
    expect(el.limit).toBe(0);
  });

  it("creates containers lazily, on document.body", async () => {
    const el = await fixture<GkNotificationProvider>(
      html`<gk-notification-provider></gk-notification-provider>`,
    );
    expect(document.querySelector(".gk-notification-container")).toBeNull();
    el.open({ message: "hi" });
    const container = document.querySelector(".gk-notification-container");
    expect(container).not.toBeNull();
    expect(container?.parentElement).toBe(document.body);
    expect(container?.classList.contains("gk-notification-container--top-right")).toBe(
      true,
    );
    expect(document.getElementById("gk-notification-container-style")).not.toBeNull();
  });

  it("passes options to the rendered card", async () => {
    const el = await fixture<GkNotificationProvider>(
      html`<gk-notification-provider></gk-notification-provider>`,
    );
    el.open({
      title: "T",
      message: "M",
      type: "warning",
      duration: 0,
      closable: true,
    });
    const [card] = cards();
    expect(card.title).toBe("T");
    expect(card.message).toBe("M");
    expect(card.type).toBe("warning");
    expect(card.duration).toBe(0);
    expect(card.closable).toBe(true);
  });

  it("uses the provider placement by default and per-call overrides", async () => {
    const el = await fixture<GkNotificationProvider>(
      html`<gk-notification-provider placement="bottom-left"></gk-notification-provider>`,
    );
    el.open({ message: "a", duration: 0 });
    el.open({ message: "b", duration: 0, placement: "top-left" });
    expect(cards(".gk-notification-container--bottom-left").map((c) => c.message)).toEqual(["a"]);
    expect(cards(".gk-notification-container--top-left").map((c) => c.message)).toEqual(["b"]);
  });

  it.each(["top-right", "top-left", "bottom-right", "bottom-left"] as const)(
    "supports placement %s",
    async (placement) => {
      const el = await fixture<GkNotificationProvider>(
        html`<gk-notification-provider></gk-notification-provider>`,
      );
      el.open({ message: "x", duration: 0, placement });
      expect(
        document.querySelectorAll(`.gk-notification-container--${placement} gk-notification`).length,
      ).toBe(1);
    },
  );

  it("falls back to top-right for an unknown placement", async () => {
    const el = await fixture<GkNotificationProvider>(
      html`<gk-notification-provider></gk-notification-provider>`,
    );
    el.open({
      message: "x",
      duration: 0,
      placement: "middle" as unknown as "top-right",
    });
    expect(
      document.querySelectorAll(".gk-notification-container--top-right gk-notification").length,
    ).toBe(1);
  });

  it("stacks oldest first in DOM order", async () => {
    const el = await fixture<GkNotificationProvider>(
      html`<gk-notification-provider></gk-notification-provider>`,
    );
    el.open({ message: "1", duration: 0 });
    el.open({ message: "2", duration: 0 });
    el.open({ message: "3", duration: 0 });
    expect(cards().map((c) => c.message)).toEqual(["1", "2", "3"]);
    expect(el.count).toBe(3);
  });

  it("limit closes the oldest notification in that placement", async () => {
    const el = await fixture<GkNotificationProvider>(
      html`<gk-notification-provider limit="2"></gk-notification-provider>`,
    );
    const onClose = vi.fn();
    el.open({ message: "a", duration: 0, onClose });
    el.open({ message: "b", duration: 0 });
    el.open({ message: "c", duration: 0 });
    expect(onClose).toHaveBeenCalledWith("api");
    expect(el.count).toBe(2);
    vi.advanceTimersByTime(200);
    expect(cards().map((c) => c.message)).toEqual(["b", "c"]);
  });

  it("limit is counted per placement", async () => {
    const el = await fixture<GkNotificationProvider>(
      html`<gk-notification-provider limit="1"></gk-notification-provider>`,
    );
    el.open({ message: "a", duration: 0, placement: "top-right" });
    el.open({ message: "b", duration: 0, placement: "bottom-right" });
    expect(el.count).toBe(2);
  });

  it("auto-closes after the duration and fires onClose('timeout')", async () => {
    const el = await fixture<GkNotificationProvider>(
      html`<gk-notification-provider></gk-notification-provider>`,
    );
    const onClose = vi.fn();
    el.open({ message: "x", duration: 1000, onClose });
    await settle();
    vi.advanceTimersByTime(1000);
    expect(onClose).toHaveBeenCalledWith("timeout");
    expect(el.count).toBe(0);
    vi.advanceTimersByTime(200);
    expect(cards().length).toBe(0);
  });

  it("closeAll closes everything with reason 'api'", async () => {
    const el = await fixture<GkNotificationProvider>(
      html`<gk-notification-provider></gk-notification-provider>`,
    );
    const onClose = vi.fn();
    el.open({ message: "a", duration: 0, onClose });
    el.open({ message: "b", duration: 0, placement: "bottom-left", onClose });
    el.closeAll();
    expect(onClose).toHaveBeenCalledTimes(2);
    expect(onClose).toHaveBeenNthCalledWith(1, "api");
    expect(el.count).toBe(0);
    vi.advanceTimersByTime(200);
    expect(cards().length).toBe(0);
  });

  it("the card's close button removes it and reports 'close-button'", async () => {
    const el = await fixture<GkNotificationProvider>(
      html`<gk-notification-provider></gk-notification-provider>`,
    );
    const onClose = vi.fn();
    el.open({ message: "x", duration: 0, closable: true, onClose });
    await settle();
    (cards()[0].shadowRoot!.querySelector("[part='close']") as HTMLElement).click();
    expect(onClose).toHaveBeenCalledWith("close-button");
    expect(el.count).toBe(0);
  });

  it("reusing a key updates the open notification in place", async () => {
    const el = await fixture<GkNotificationProvider>(
      html`<gk-notification-provider></gk-notification-provider>`,
    );
    el.open({ key: "k", message: "one", duration: 1000 });
    vi.advanceTimersByTime(800);
    el.open({ key: "k", message: "two", duration: 1000 });
    expect(cards().length).toBe(1);
    expect(cards()[0].message).toBe("two");
    vi.advanceTimersByTime(800);
    expect(el.count).toBe(1);
    vi.advanceTimersByTime(200);
    expect(el.count).toBe(0);
  });

  it("removes its cards and containers when disconnected", async () => {
    const el = await fixture<GkNotificationProvider>(
      html`<gk-notification-provider></gk-notification-provider>`,
    );
    el.open({ message: "x", duration: 0 });
    el.remove();
    expect(document.querySelector(".gk-notification-container")).toBeNull();
    expect(document.querySelector("gk-notification")).toBeNull();
    expect(document.getElementById("gk-notification-container-style")).toBeNull();
  });

  it("focusin promotes an earlier provider to the top", async () => {
    const wrap = await fixture(html`
      <div>
        <gk-notification-provider id="first"><button>1</button></gk-notification-provider>
        <gk-notification-provider id="second"><button>2</button></gk-notification-provider>
      </div>
    `);
    const first = wrap.querySelector("#first") as GkNotificationProvider;
    const second = wrap.querySelector("#second") as GkNotificationProvider;
    expect(getTopNotificationProvider()).toBe(second);
    first.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    expect(getTopNotificationProvider()).toBe(first);
  });
});

describe("gkNotification", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    cleanup();
  });
  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it("lazily creates a provider on document.body when none exists", () => {
    expect(document.querySelector("gk-notification-provider")).toBeNull();
    gkNotification.open({ message: "hi", duration: 0 });
    const provider = document.querySelector("gk-notification-provider");
    expect(provider).not.toBeNull();
    expect(provider?.parentElement).toBe(document.body);
    expect(cards().length).toBe(1);
  });

  it("reuses an existing provider instead of creating another", async () => {
    const el = await fixture<GkNotificationProvider>(
      html`<gk-notification-provider placement="bottom-right"></gk-notification-provider>`,
    );
    gkNotification.open({ message: "hi", duration: 0 });
    expect(document.querySelectorAll("gk-notification-provider").length).toBe(1);
    expect(el.count).toBe(1);
    expect(
      document.querySelectorAll(".gk-notification-container--bottom-right gk-notification").length,
    ).toBe(1);
  });

  it("open passes title/message/type and defaults closable to true", () => {
    gkNotification.open({ title: "T", message: "M", type: "success", duration: 0 });
    const [card] = cards();
    expect(card.title).toBe("T");
    expect(card.message).toBe("M");
    expect(card.type).toBe("success");
    expect(card.closable).toBe(true);
  });

  it("closable: false is passed through", () => {
    gkNotification.open({ message: "M", duration: 0, closable: false });
    expect(cards()[0].closable).toBe(false);
  });

  it.each(["info", "success", "warning", "danger"] as const)(
    "%s shorthand sets the type",
    (type) => {
      gkNotification[type]({ message: "x", duration: 0 });
      expect(cards()[0].type).toBe(type);
    },
  );

  it("shorthands accept a plain string message", () => {
    gkNotification.success("Saved");
    const [card] = cards();
    expect(card.message).toBe("Saved");
    expect(card.type).toBe("success");
    expect(card.duration).toBe(4500);
  });

  it("open accepts a plain string and keeps it untyped", () => {
    gkNotification.open("Hello");
    expect(cards()[0].message).toBe("Hello");
    expect(cards()[0].type).toBe("");
  });

  it("shorthand type wins over options.type", () => {
    gkNotification.danger({ message: "x", duration: 0, type: "info" });
    expect(cards()[0].type).toBe("danger");
  });

  it("handle.close() closes with reason 'api' and runs onClose", () => {
    const onClose = vi.fn();
    const handle = gkNotification.open({ message: "x", duration: 0, onClose });
    handle.close();
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledWith("api");
    handle.close();
    expect(onClose).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(200);
    expect(cards().length).toBe(0);
  });

  it("content node is appended to the card's default slot", () => {
    const body = document.createElement("div");
    body.id = "rich";
    const handle = gkNotification.open({ message: "m", content: body, duration: 0 });
    expect(cards()[0].querySelector("#rich")).toBe(body);
    const next = document.createElement("p");
    next.id = "next";
    handle.update({ content: next });
    expect(cards()[0].querySelector("#rich")).toBeNull();
    expect(cards()[0].querySelector("#next")).toBe(next);
  });

  it("handle.update() patches the open notification", () => {
    const handle = gkNotification.open({ message: "x", duration: 0 });
    handle.update({ message: "y", type: "danger", title: "Oops" });
    const [card] = cards();
    expect(card.message).toBe("y");
    expect(card.type).toBe("danger");
    expect(card.title).toBe("Oops");
  });

  it("a stale handle does not close a newer notification with the same key", () => {
    const first = gkNotification.open({ key: "k", message: "1", duration: 0 });
    first.close();
    gkNotification.open({ key: "k", message: "2", duration: 0 });
    first.close();
    vi.advanceTimersByTime(200);
    expect(cards().map((c) => c.message)).toEqual(["2"]);
  });

  it("onClose receives 'timeout' on auto-close", async () => {
    const onClose = vi.fn();
    gkNotification.info({ message: "x", duration: 500, onClose });
    await settle();
    vi.advanceTimersByTime(500);
    expect(onClose).toHaveBeenCalledWith("timeout");
  });

  it("per-call placement routes to that container", () => {
    gkNotification.open({ message: "x", duration: 0, placement: "bottom-left" });
    expect(
      document.querySelectorAll(".gk-notification-container--bottom-left gk-notification").length,
    ).toBe(1);
  });

  it("closeAll closes everything on the active provider", () => {
    gkNotification.info({ message: "a", duration: 0 });
    gkNotification.info({ message: "b", duration: 0, placement: "top-left" });
    gkNotification.closeAll();
    vi.advanceTimersByTime(200);
    expect(cards().length).toBe(0);
  });

  it("closeAll without a provider is a no-op and does not create one", () => {
    expect(() => gkNotification.closeAll()).not.toThrow();
    expect(document.querySelector("gk-notification-provider")).toBeNull();
  });
});
