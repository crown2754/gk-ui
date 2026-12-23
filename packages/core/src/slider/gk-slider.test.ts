import { describe, it, expect, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-slider.js";
import { snapToStep } from "./gk-slider.js";
import type { GkSlider } from "./gk-slider.js";

const q = (el: GkSlider, sel: string) =>
  el.shadowRoot?.querySelector(sel) as HTMLElement | null;
const qa = (el: GkSlider, sel: string) =>
  Array.from(el.shadowRoot?.querySelectorAll(sel) ?? []) as HTMLElement[];
const thumbs = (el: GkSlider) => qa(el, '[role="slider"]');
const track = (el: GkSlider) => q(el, '[part="track"]')!;

/** happy-dom has no layout: pretend the track spans x = 100…300 (200px). */
function stubTrack(el: GkSlider) {
  track(el).getBoundingClientRect = () =>
    ({
      left: 100,
      right: 300,
      width: 200,
      top: 0,
      bottom: 20,
      height: 20,
      x: 100,
      y: 0,
      toJSON: () => ({}),
    }) as DOMRect;
}

function pointer(target: Element, type: string, clientX: number) {
  target.dispatchEvent(
    new MouseEvent(type, { clientX, bubbles: true, composed: true, button: 0 }),
  );
}

function key(target: Element, k: string) {
  target.dispatchEvent(
    new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }),
  );
}

describe("gk-slider", () => {
  it("has expected defaults", async () => {
    const el = await fixture<GkSlider>(html`<gk-slider></gk-slider>`);
    expect(el.value).toBe(0);
    expect(el.min).toBe(0);
    expect(el.max).toBe(100);
    expect(el.step).toBe(1);
    expect(el.disabled).toBe(false);
    expect(el.range).toBe(false);
    expect(el.low).toBe(0);
    expect(el.high).toBe(100);
    expect(el.showValue).toBe(false);
    expect(el.marks).toEqual([]);
    expect(el.size).toBe("md");
    expect(el.lowLabel).toBe("Minimum");
    expect(el.highLabel).toBe("Maximum");
    expect(thumbs(el)).toHaveLength(1);
  });

  describe("snapToStep", () => {
    it("clamps to min / max", () => {
      expect(snapToStep(-5, 0, 100, 1)).toBe(0);
      expect(snapToStep(150, 0, 100, 1)).toBe(100);
    });

    it("snaps to the nearest step from min", () => {
      expect(snapToStep(7, 0, 100, 5)).toBe(5);
      expect(snapToStep(8, 0, 100, 5)).toBe(10);
      expect(snapToStep(13, 3, 100, 5)).toBe(13);
      expect(snapToStep(14, 3, 100, 5)).toBe(13);
    });

    it("avoids float noise with 0.1 steps", () => {
      expect(snapToStep(0.1 + 0.2, 0, 1, 0.1)).toBe(0.3);
      expect(snapToStep(0.30000000000000004, 0, 1, 0.1)).toBe(0.3);
      expect(snapToStep(0.7000000000000001, 0, 1, 0.1)).toBe(0.7);
      expect(snapToStep(0.55, 0, 1, 0.01)).toBe(0.55);
    });

    it("never exceeds max when max is not a step multiple", () => {
      expect(snapToStep(100, 0, 100, 30)).toBe(90);
    });

    it("only clamps with an invalid step and tolerates NaN", () => {
      expect(snapToStep(3.7, 0, 10, 0)).toBe(3.7);
      expect(snapToStep(Number.NaN, 2, 10, 1)).toBe(2);
    });
  });

  it("coerces string props", async () => {
    const el = await fixture<GkSlider>(html`<gk-slider></gk-slider>`);
    (el as unknown as Record<string, unknown>).value = "40";
    (el as unknown as Record<string, unknown>).min = "10";
    (el as unknown as Record<string, unknown>).max = "50";
    (el as unknown as Record<string, unknown>).step = "5";
    await el.updateComplete;
    const t = thumbs(el)[0];
    expect(t.getAttribute("aria-valuenow")).toBe("40");
    expect(t.getAttribute("aria-valuemin")).toBe("10");
    expect(t.getAttribute("aria-valuemax")).toBe("50");
    key(t, "ArrowRight");
    await el.updateComplete;
    expect(el.value).toBe(45);
  });

  it("clamps and snaps out-of-range values for display", async () => {
    const el = await fixture<GkSlider>(
      html`<gk-slider value="250" step="10"></gk-slider>`,
    );
    expect(thumbs(el)[0].getAttribute("aria-valuenow")).toBe("100");
    el.value = 33;
    await el.updateComplete;
    expect(thumbs(el)[0].getAttribute("aria-valuenow")).toBe("30");
  });

  it("falls back to defaults for non-numeric strings", async () => {
    const el = await fixture<GkSlider>(
      html`<gk-slider value="abc" max="xyz"></gk-slider>`,
    );
    expect(thumbs(el)[0].getAttribute("aria-valuenow")).toBe("0");
    expect(thumbs(el)[0].getAttribute("aria-valuemax")).toBe("100");
  });

  it("positions the thumb and fill by percentage", async () => {
    const el = await fixture<GkSlider>(
      html`<gk-slider value="25" min="0" max="100"></gk-slider>`,
    );
    expect(thumbs(el)[0].style.left).toBe("25%");
    expect(q(el, '[part="fill"]')!.style.width).toBe("25%");
  });

  describe("keyboard", () => {
    it("arrow keys move by step and emit input + change", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider value="10" step="5"></gk-slider>`,
      );
      const onInput = vi.fn();
      const onChange = vi.fn();
      el.addEventListener("input", onInput);
      el.addEventListener("change", onChange);
      key(thumbs(el)[0], "ArrowRight");
      await el.updateComplete;
      expect(el.value).toBe(15);
      expect(onInput).toHaveBeenCalledTimes(1);
      expect((onInput.mock.calls[0][0] as CustomEvent).detail).toEqual({
        value: 15,
      });
      expect(onChange).toHaveBeenCalledTimes(1);
      expect((onChange.mock.calls[0][0] as CustomEvent).detail).toEqual({
        value: 15,
      });
      key(thumbs(el)[0], "ArrowDown");
      key(thumbs(el)[0], "ArrowLeft");
      await el.updateComplete;
      expect(el.value).toBe(5);
      key(thumbs(el)[0], "ArrowUp");
      await el.updateComplete;
      expect(el.value).toBe(10);
    });

    it("PageUp / PageDown move by ten steps", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider value="50" step="2"></gk-slider>`,
      );
      key(thumbs(el)[0], "PageUp");
      await el.updateComplete;
      expect(el.value).toBe(70);
      key(thumbs(el)[0], "PageDown");
      key(thumbs(el)[0], "PageDown");
      await el.updateComplete;
      expect(el.value).toBe(30);
    });

    it("Home / End jump to min / max", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider value="40" min="10" max="90"></gk-slider>`,
      );
      key(thumbs(el)[0], "End");
      await el.updateComplete;
      expect(el.value).toBe(90);
      key(thumbs(el)[0], "Home");
      await el.updateComplete;
      expect(el.value).toBe(10);
    });

    it("emits nothing at a bound and ignores other keys", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider value="100"></gk-slider>`,
      );
      const spy = vi.fn();
      el.addEventListener("input", spy);
      el.addEventListener("change", spy);
      key(thumbs(el)[0], "ArrowRight");
      key(thumbs(el)[0], "a");
      expect(spy).not.toHaveBeenCalled();
    });

    it("handles decimal steps without float noise", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider value="0.2" min="0" max="1" step="0.1"></gk-slider>`,
      );
      key(thumbs(el)[0], "ArrowRight");
      await el.updateComplete;
      expect(el.value).toBe(0.3);
    });
  });

  describe("disabled", () => {
    it("blocks keys and pointer interaction", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider disabled value="20"></gk-slider>`,
      );
      stubTrack(el);
      const spy = vi.fn();
      el.addEventListener("input", spy);
      el.addEventListener("change", spy);
      key(thumbs(el)[0], "ArrowRight");
      key(thumbs(el)[0], "End");
      pointer(track(el), "pointerdown", 250);
      pointer(track(el), "pointerup", 250);
      await el.updateComplete;
      expect(el.value).toBe(20);
      expect(spy).not.toHaveBeenCalled();
    });

    it("exposes aria-disabled and removes the thumb from tab order", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider disabled></gk-slider>`,
      );
      const t = thumbs(el)[0];
      expect(t.getAttribute("aria-disabled")).toBe("true");
      expect(t.getAttribute("tabindex")).toBe("-1");
      expect(el.hasAttribute("disabled")).toBe(true);
    });
  });

  describe("pointer", () => {
    it("track click sets the value and emits input then change on release", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider value="0"></gk-slider>`,
      );
      stubTrack(el);
      const events: string[] = [];
      el.addEventListener("input", () => events.push("input"));
      el.addEventListener("change", (e) => {
        events.push("change");
        expect((e as CustomEvent).detail).toEqual({ value: 50 });
      });
      pointer(track(el), "pointerdown", 200);
      pointer(track(el), "pointerup", 200);
      await el.updateComplete;
      expect(el.value).toBe(50);
      expect(events).toEqual(["input", "change"]);
    });

    it("dragging updates live and commits once on release", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider value="0"></gk-slider>`,
      );
      stubTrack(el);
      const onInput = vi.fn();
      const onChange = vi.fn();
      el.addEventListener("input", onInput);
      el.addEventListener("change", onChange);
      pointer(track(el), "pointerdown", 100);
      pointer(track(el), "pointermove", 140);
      pointer(track(el), "pointermove", 180);
      await el.updateComplete;
      expect(el.value).toBe(40);
      expect(onChange).not.toHaveBeenCalled();
      pointer(track(el), "pointermove", 999);
      pointer(track(el), "pointerup", 999);
      await el.updateComplete;
      expect(el.value).toBe(100);
      expect(onInput.mock.calls.length).toBeGreaterThanOrEqual(3);
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it("ignores pointermove when not dragging", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider value="10"></gk-slider>`,
      );
      stubTrack(el);
      pointer(track(el), "pointermove", 250);
      expect(el.value).toBe(10);
    });

    it("clicking the current value emits no change", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider value="50"></gk-slider>`,
      );
      stubTrack(el);
      const spy = vi.fn();
      el.addEventListener("change", spy);
      pointer(track(el), "pointerdown", 200);
      pointer(track(el), "pointerup", 200);
      expect(spy).not.toHaveBeenCalled();
    });

    it("snaps pointer positions to the step", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider step="10"></gk-slider>`,
      );
      stubTrack(el);
      pointer(track(el), "pointerdown", 100 + 2 * 37); // raw 37 → 40
      pointer(track(el), "pointerup", 100 + 2 * 37);
      await el.updateComplete;
      expect(el.value).toBe(40);
    });
  });

  describe("range", () => {
    it("renders two labelled thumbs", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider range low="20" high="80"></gk-slider>`,
      );
      const [lo, hi] = thumbs(el);
      expect(thumbs(el)).toHaveLength(2);
      expect(lo.getAttribute("aria-label")).toBe("Minimum");
      expect(hi.getAttribute("aria-label")).toBe("Maximum");
      expect(lo.getAttribute("aria-valuenow")).toBe("20");
      expect(hi.getAttribute("aria-valuenow")).toBe("80");
      const fill = q(el, '[part="fill"]')!;
      expect(fill.style.left).toBe("20%");
      expect(fill.style.width).toBe("60%");
    });

    it("uses low-label / high-label attributes", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider range low-label="From" high-label="To"></gk-slider>`,
      );
      expect(thumbs(el)[0].getAttribute("aria-label")).toBe("From");
      expect(thumbs(el)[1].getAttribute("aria-label")).toBe("To");
    });

    it("keyboard emits { low, high } and the thumbs cannot cross", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider range low="40" high="42"></gk-slider>`,
      );
      const onChange = vi.fn();
      el.addEventListener("change", onChange);
      const [lo, hi] = thumbs(el);
      key(lo, "PageUp"); // 40 + 10 → capped at high (42)
      await el.updateComplete;
      expect(el.low).toBe(42);
      expect(el.high).toBe(42);
      expect((onChange.mock.calls[0][0] as CustomEvent).detail).toEqual({
        low: 42,
        high: 42,
      });
      key(hi, "ArrowLeft"); // would go below low
      await el.updateComplete;
      expect(el.low).toBe(42);
      expect(el.high).toBe(42);
      expect(onChange).toHaveBeenCalledTimes(1);
      key(hi, "End");
      key(lo, "Home");
      await el.updateComplete;
      expect(el.low).toBe(0);
      expect(el.high).toBe(100);
    });

    it("per-thumb aria bounds reflect the other thumb", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider range low="20" high="80"></gk-slider>`,
      );
      const [lo, hi] = thumbs(el);
      expect(lo.getAttribute("aria-valuemin")).toBe("0");
      expect(lo.getAttribute("aria-valuemax")).toBe("80");
      expect(hi.getAttribute("aria-valuemin")).toBe("20");
      expect(hi.getAttribute("aria-valuemax")).toBe("100");
    });

    it("clamps low above high when rendering", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider range low="90" high="30"></gk-slider>`,
      );
      expect(thumbs(el)[0].getAttribute("aria-valuenow")).toBe("30");
      expect(thumbs(el)[1].getAttribute("aria-valuenow")).toBe("30");
    });

    it("resolves defaults lazily against min / max", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider range min="20" max="60"></gk-slider>`,
      );
      expect(thumbs(el)[0].getAttribute("aria-valuenow")).toBe("20");
      expect(thumbs(el)[1].getAttribute("aria-valuenow")).toBe("60");
    });

    it("track click moves the nearest thumb", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider range low="20" high="80"></gk-slider>`,
      );
      stubTrack(el);
      const onChange = vi.fn();
      el.addEventListener("change", onChange);
      pointer(track(el), "pointerdown", 100 + 2 * 30); // 30 → nearer low (20)
      pointer(track(el), "pointerup", 100 + 2 * 30);
      await el.updateComplete;
      expect(el.low).toBe(30);
      expect(el.high).toBe(80);
      pointer(track(el), "pointerdown", 100 + 2 * 70); // 70 → nearer high (80)
      pointer(track(el), "pointerup", 100 + 2 * 70);
      await el.updateComplete;
      expect(el.low).toBe(30);
      expect(el.high).toBe(70);
      expect(onChange).toHaveBeenCalledTimes(2);
      expect((onChange.mock.calls[1][0] as CustomEvent).detail).toEqual({
        low: 30,
        high: 70,
      });
    });

    it("dragging a thumb past the other stops at it", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider range low="20" high="60"></gk-slider>`,
      );
      stubTrack(el);
      const lo = thumbs(el)[0];
      pointer(lo, "pointerdown", 100 + 2 * 20);
      pointer(track(el), "pointermove", 100 + 2 * 90);
      await el.updateComplete;
      expect(el.low).toBe(60);
      expect(el.high).toBe(60);
      pointer(track(el), "pointerup", 100 + 2 * 90);
    });
  });

  describe("aria", () => {
    it("exposes slider semantics", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider aria-label="Volume" value="30"></gk-slider>`,
      );
      const t = thumbs(el)[0];
      expect(t.getAttribute("role")).toBe("slider");
      expect(t.getAttribute("tabindex")).toBe("0");
      expect(t.getAttribute("aria-orientation")).toBe("horizontal");
      expect(t.getAttribute("aria-valuemin")).toBe("0");
      expect(t.getAttribute("aria-valuemax")).toBe("100");
      expect(t.getAttribute("aria-valuenow")).toBe("30");
      expect(t.getAttribute("aria-valuetext")).toBe("30");
      expect(t.getAttribute("aria-disabled")).toBe("false");
      expect(t.getAttribute("aria-label")).toBe("Volume");
    });

    it("uses a mark label as aria-valuetext when it matches", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider
          value="50"
          .marks=${[{ value: 50, label: "Half" }]}
        ></gk-slider>`,
      );
      expect(thumbs(el)[0].getAttribute("aria-valuetext")).toBe("Half");
    });
  });

  describe("marks", () => {
    it("renders ticks and labels from the property", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider
          .marks=${[
            { value: 0, label: "0°C" },
            { value: 50 },
            { value: 100, label: "100°C" },
          ]}
        ></gk-slider>`,
      );
      expect(qa(el, '[part="tick"]')).toHaveLength(3);
      const labels = qa(el, '[part="mark-label"]');
      expect(labels.map((l) => l.textContent)).toEqual(["0°C", "100°C"]);
      expect(labels[1].style.left).toBe("100%");
    });

    it("accepts a JSON attribute", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider
          marks='[{"value":25,"label":"Low"},{"value":75,"label":"High"}]'
        ></gk-slider>`,
      );
      expect(el.marks).toHaveLength(2);
      expect(qa(el, '[part="mark-label"]').map((l) => l.textContent)).toEqual([
        "Low",
        "High",
      ]);
    });

    it("ignores invalid JSON and out-of-range marks", async () => {
      const bad = await fixture<GkSlider>(
        html`<gk-slider marks="not json"></gk-slider>`,
      );
      expect(bad.marks).toEqual([]);
      const el = await fixture<GkSlider>(
        html`<gk-slider
          .marks=${[{ value: 500, label: "far" }, { value: 10, label: "ok" }]}
        ></gk-slider>`,
      );
      expect(qa(el, '[part="tick"]')).toHaveLength(1);
    });

    it("renders no label row when no mark has a label", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider .marks=${[{ value: 50 }]}></gk-slider>`,
      );
      expect(q(el, '[part="marks"]')).toBeNull();
      expect(qa(el, '[part="tick"]')).toHaveLength(1);
    });
  });

  describe("show-value", () => {
    it("renders no value label by default", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider value="30"></gk-slider>`,
      );
      expect(q(el, '[part="value"]')).toBeNull();
    });

    it("renders the current value above the thumb and tracks changes", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider show-value value="30"></gk-slider>`,
      );
      expect(q(el, '[part="value"]')!.textContent?.trim()).toBe("30");
      key(thumbs(el)[0], "ArrowRight");
      await el.updateComplete;
      expect(q(el, '[part="value"]')!.textContent?.trim()).toBe("31");
    });

    it("renders a label per thumb in range mode", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider show-value range low="10" high="90"></gk-slider>`,
      );
      expect(
        qa(el, '[part="value"]').map((v) => v.textContent?.trim()),
      ).toEqual(["10", "90"]);
    });
  });

  describe("size", () => {
    it("reflects size to the attribute", async () => {
      const el = await fixture<GkSlider>(
        html`<gk-slider size="sm"></gk-slider>`,
      );
      expect(el.size).toBe("sm");
      expect(el.getAttribute("size")).toBe("sm");
      el.size = "md";
      await el.updateComplete;
      expect(el.getAttribute("size")).toBe("md");
    });

    it("reflects the default size", async () => {
      const el = await fixture<GkSlider>(html`<gk-slider></gk-slider>`);
      expect(el.getAttribute("size")).toBe("md");
    });
  });
});
