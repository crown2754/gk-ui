import { afterEach, describe, expect, it, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-affix.js";
import type { GkAffix } from "./gk-affix.js";

describe("gk-affix", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("defaults offset-top 0 and is not affixed", async () => {
    const el = await fixture<GkAffix>(
      html`<gk-affix><button>Pin</button></gk-affix>`,
    );
    expect(el.offsetTop).toBe(0);
    expect(el.affixed).toBe(false);
  });

  it("becomes affixed when the placeholder scrolls past offset-top", async () => {
    const el = await fixture<GkAffix>(
      html`<gk-affix offset-top="10"><div>Pin</div></gk-affix>`,
    );
    const spy = vi.fn();
    el.addEventListener("change", spy);
    vi.spyOn(el, "getBoundingClientRect").mockReturnValue({
      top: 4,
      bottom: 44,
      left: 0,
      right: 100,
      width: 100,
      height: 40,
      x: 0,
      y: 4,
      toJSON() {
        return {};
      },
    });
    el.updatePosition();
    await el.updateComplete;
    expect(el.affixed).toBe(true);
    expect(spy).toHaveBeenCalled();
    expect((spy.mock.calls[0][0] as CustomEvent).detail).toEqual({
      affixed: true,
    });
  });

  it("coerces offset-top from the attribute", async () => {
    const el = await fixture<GkAffix>(
      html`<gk-affix offset-top="24"><span>Pin</span></gk-affix>`,
    );
    expect(el.offsetTop).toBe(24);
  });
});
