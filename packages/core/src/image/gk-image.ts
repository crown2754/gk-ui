import { LitElement, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { prefersZh } from "../internal/field.js";
import {
  IMAGE_PREVIEW_STYLE_ID,
  imagePreviewCssText,
  imageStyles,
} from "./gk-image.styles.js";

export type GkImageFit = "fill" | "contain" | "cover" | "none" | "scale-down";

function toCssSize(value: number | string | undefined) {
  if (value == null || value === "") return null;
  if (typeof value === "number") {
    return Number.isFinite(value) ? `${value}px` : null;
  }
  const trimmed = String(value).trim();
  if (!trimmed) return null;
  if (/^\d+(\.\d+)?$/.test(trimmed)) return `${Number(trimmed)}px`;
  return trimmed;
}

@customElement("gk-image")
export class GkImage extends LitElement {
  static styles = imageStyles;

  @property({ reflect: true })
  src = "";

  @property()
  alt = "";

  @property({
    converter: {
      fromAttribute(value: string | null) {
        if (value == null || value === "") return undefined;
        const n = Number(value);
        return Number.isFinite(n) && /^\d+(\.\d+)?$/.test(value.trim())
          ? n
          : value;
      },
    },
  })
  width?: number | string;

  @property({
    converter: {
      fromAttribute(value: string | null) {
        if (value == null || value === "") return undefined;
        const n = Number(value);
        return Number.isFinite(n) && /^\d+(\.\d+)?$/.test(value.trim())
          ? n
          : value;
      },
    },
  })
  height?: number | string;

  @property({ reflect: true })
  fit: GkImageFit | string = "cover";

  @property({ type: Boolean, reflect: true })
  preview = false;

  @state()
  private failed = false;

  @state()
  private previewOpen = false;

  private overlay: HTMLDivElement | null = null;

  disconnectedCallback() {
    this.teardownPreview();
    super.disconnectedCallback();
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("src")) this.failed = false;
    const width = toCssSize(this.width);
    const height = toCssSize(this.height);
    this.style.setProperty("--gk-image-width", width);
    this.style.setProperty("--gk-image-height", height);
    this.style.setProperty("--gk-image-fit", this.fit || "cover");
    if (this.previewOpen) this.ensurePreview();
    else this.teardownPreview();
  }

  private onError = () => {
    this.failed = true;
    this.dispatchEvent(
      new CustomEvent("error", {
        bubbles: true,
        composed: true,
      }),
    );
  };

  private onBaseClick = () => {
    if (!this.preview || this.failed || !this.src) return;
    this.previewOpen = true;
    this.dispatchEvent(
      new CustomEvent("gk-preview-open", {
        detail: { open: true },
        bubbles: true,
        composed: true,
      }),
    );
  };

  private closePreview = () => {
    if (!this.previewOpen) return;
    this.previewOpen = false;
    this.dispatchEvent(
      new CustomEvent("gk-preview-close", {
        detail: { open: false },
        bubbles: true,
        composed: true,
      }),
    );
  };

  private ensurePreview() {
    if (!document.getElementById(IMAGE_PREVIEW_STYLE_ID)) {
      const styleEl = document.createElement("style");
      styleEl.id = IMAGE_PREVIEW_STYLE_ID;
      styleEl.textContent = imagePreviewCssText;
      document.head.appendChild(styleEl);
    }
    if (!this.overlay) {
      this.overlay = document.createElement("div");
      this.overlay.className = "gk-image-preview";
      this.overlay.addEventListener("click", this.onOverlayClick);
      document.body.appendChild(this.overlay);
    }
    this.overlay.replaceChildren();
    const img = document.createElement("img");
    img.src = this.src;
    img.alt = this.alt;
    const close = document.createElement("button");
    close.type = "button";
    close.setAttribute("part", "close");
    close.setAttribute("aria-label", prefersZh(this) ? "關閉" : "Close");
    close.textContent = "×";
    close.addEventListener("click", (e) => {
      e.stopPropagation();
      this.closePreview();
    });
    this.overlay.append(img, close);
  }

  private onOverlayClick = (e: Event) => {
    if (e.target === this.overlay) this.closePreview();
  };

  private teardownPreview() {
    if (this.overlay) {
      this.overlay.removeEventListener("click", this.onOverlayClick);
      this.overlay.remove();
      this.overlay = null;
    }
    if (!document.querySelector(".gk-image-preview")) {
      document.getElementById(IMAGE_PREVIEW_STYLE_ID)?.remove();
    }
  }

  render() {
    const showImage = Boolean(this.src) && !this.failed;
    return html`
      <div part="base" @click=${this.onBaseClick}>
        ${showImage
          ? html`<img
              part="image"
              src=${this.src}
              alt=${this.alt}
              @error=${this.onError}
            />`
          : html`<div part="fallback">
              <slot name="fallback"
                >${prefersZh(this) ? "無法載入圖片" : "Failed to load"}</slot
              >
            </div>`}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-image": GkImage;
  }
}
