import { css } from "lit";

export const imageStyles = css`
  :host {
    display: inline-block;
    vertical-align: middle;
    max-width: 100%;
  }

  [part="base"] {
    box-sizing: border-box;
    display: block;
    overflow: hidden;
    width: var(--gk-image-width, 100%);
    height: var(--gk-image-height, auto);
    background: var(--gk-color-button-default, rgba(46, 51, 56, 0.05));
    border-radius: var(--gk-radius-sm, 0.375rem);
    color: var(--gk-color-on-surface, rgb(31, 34, 37));
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
  }

  :host([preview]) [part="base"] {
    cursor: zoom-in;
  }

  [part="image"] {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: var(--gk-image-fit, cover);
  }

  [part="fallback"] {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 6rem;
    width: 100%;
    height: 100%;
    padding: 0.75rem;
    color: var(--gk-color-on-surface-muted, rgb(118, 124, 130));
    font-size: 0.875rem;
    text-align: center;
  }
`;

export const IMAGE_PREVIEW_STYLE_ID = "gk-image-preview-style";

export const imagePreviewCssText = `
.gk-image-preview {
  position: fixed;
  inset: 0;
  z-index: 4100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: color-mix(in srgb, #000 62%, transparent);
}
.gk-image-preview img {
  max-width: min(92vw, 72rem);
  max-height: 86vh;
  object-fit: contain;
  border-radius: var(--gk-radius-sm, 0.375rem);
  background: var(--gk-color-surface, #fff);
}
.gk-image-preview [part="close"] {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 2rem;
  height: 2rem;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--gk-color-surface, #fff);
  color: var(--gk-color-on-surface, rgb(31, 34, 37));
  cursor: pointer;
  font-size: 1.25rem;
  line-height: 1;
}
`;
