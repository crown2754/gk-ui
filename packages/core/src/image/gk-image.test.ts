import { describe, expect, it } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "./gk-image.js";
import type { GkImage } from "./gk-image.js";

const PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";

describe("gk-image", () => {
  it("renders the image with alt text", async () => {
    const el = await fixture<GkImage>(
      html`<gk-image src=${PIXEL} alt="Pixel"></gk-image>`,
    );
    const img = el.shadowRoot?.querySelector("img");
    expect(img?.getAttribute("src")).toBe(PIXEL);
    expect(img?.getAttribute("alt")).toBe("Pixel");
  });

  it("shows fallback content after an error", async () => {
    const el = await fixture<GkImage>(
      html`<gk-image src="/missing.png" alt="Missing"><span slot="fallback">Broken</span></gk-image>`,
    );
    const img = el.shadowRoot?.querySelector("img") as HTMLImageElement;
    img.dispatchEvent(new Event("error"));
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector("img")).toBeNull();
    expect(el.shadowRoot?.querySelector("[part='fallback']")).toBeTruthy();
  });

  it("opens a preview overlay when preview is set", async () => {
    const el = await fixture<GkImage>(
      html`<gk-image preview src=${PIXEL} alt="Pixel"></gk-image>`,
    );
    (el.shadowRoot?.querySelector("[part='base']") as HTMLElement).click();
    await el.updateComplete;
    expect(document.querySelector(".gk-image-preview")).toBeTruthy();
    (document.querySelector(".gk-image-preview [part='close']") as HTMLButtonElement).click();
    await el.updateComplete;
    expect(document.querySelector(".gk-image-preview")).toBeNull();
  });
});
