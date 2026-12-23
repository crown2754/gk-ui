import { css } from "lit";

export const sliderStyles = css`
  :host {
    --_gk-slider-thumb: 16px;
    --_gk-slider-rail: 4px;
    display: block;
    box-sizing: border-box;
    min-width: 8rem;
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    font-weight: var(--gk-font-weight-medium, 500);
    color: var(--gk-color-text, rgb(31, 34, 37));
  }

  :host([size="sm"]) {
    --_gk-slider-thumb: 12px;
    --_gk-slider-rail: 3px;
  }

  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  [part="base"] {
    box-sizing: border-box;
    padding: 0 calc(var(--_gk-slider-thumb) / 2);
  }

  [part="track"] {
    position: relative;
    box-sizing: border-box;
    height: calc(var(--_gk-slider-thumb) + 12px);
    cursor: pointer;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([disabled]) [part="track"] {
    cursor: not-allowed;
  }

  [part="rail"],
  [part="fill"] {
    position: absolute;
    top: 50%;
    height: var(--_gk-slider-rail);
    margin-top: calc(var(--_gk-slider-rail) / -2);
    border-radius: var(--gk-radius-pill, 9999px);
  }

  [part="rail"] {
    left: 0;
    right: 0;
    background: color-mix(in srgb, var(--gk-color-text, rgb(31, 34, 37)) 14%, transparent);
  }

  [part="fill"] {
    background: var(--gk-color-brand, rgb(242, 206, 94));
  }

  [part="tick"] {
    position: absolute;
    top: 50%;
    width: 2px;
    height: calc(var(--_gk-slider-rail) + 6px);
    margin: calc((var(--_gk-slider-rail) + 6px) / -2) 0 0 -1px;
    border-radius: 1px;
    background: color-mix(in srgb, var(--gk-color-text, rgb(31, 34, 37)) 30%, transparent);
    pointer-events: none;
  }

  [part="tick"].active {
    background: var(--gk-color-brand-pressed, rgb(201, 168, 58));
  }

  [part="thumb"] {
    position: absolute;
    top: 50%;
    box-sizing: border-box;
    width: var(--_gk-slider-thumb);
    height: var(--_gk-slider-thumb);
    margin: calc(var(--_gk-slider-thumb) / -2) 0 0 calc(var(--_gk-slider-thumb) / -2);
    border: 2px solid var(--gk-color-brand, rgb(242, 206, 94));
    border-radius: var(--gk-radius-pill, 9999px);
    background: #fff;
    box-shadow: var(--gk-shadow-sm, 0 1px 2px rgb(28 25 23 / 0.08));
    cursor: grab;
    outline: none;
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }

  [part="thumb"]:hover {
    border-color: var(--gk-color-brand-pressed, rgb(201, 168, 58));
  }

  [part="thumb"]:focus-visible {
    outline: 2px solid var(--gk-color-focus-ring, rgb(242, 206, 94));
    outline-offset: 2px;
  }

  [part="thumb"].dragging {
    z-index: 2;
    border-color: var(--gk-color-brand-pressed, rgb(201, 168, 58));
    box-shadow: var(--gk-shadow-md, 0 4px 12px rgb(28 25 23 / 0.12));
    cursor: grabbing;
  }

  :host([disabled]) [part="thumb"] {
    cursor: not-allowed;
  }

  [part="value"] {
    position: absolute;
    bottom: calc(100% + 8px);
    left: 50%;
    z-index: 3;
    padding: 2px 6px;
    border-radius: var(--gk-radius-sm, 0.375rem);
    background: var(--gk-color-brand, rgb(242, 206, 94));
    color: var(--gk-color-brand-on, rgb(31, 34, 37));
    box-shadow: var(--gk-shadow-sm, 0 1px 2px rgb(28 25 23 / 0.08));
    font-size: 12px;
    line-height: 1.3;
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    transform: translateX(-50%);
    transition: opacity 120ms ease;
  }

  [part="thumb"]:hover [part="value"],
  [part="thumb"]:focus-visible [part="value"],
  [part="thumb"].dragging [part="value"] {
    opacity: 1;
  }

  [part="marks"] {
    position: relative;
    height: 1.25rem;
  }

  [part="mark-label"] {
    position: absolute;
    top: 0;
    font-size: 12px;
    line-height: 1.25rem;
    white-space: nowrap;
    color: var(--gk-color-text-muted, rgb(118, 124, 130));
    transform: translateX(-50%);
  }

  @media (prefers-reduced-motion: reduce) {
    [part="thumb"],
    [part="value"] {
      transition: none;
    }
  }
`;
