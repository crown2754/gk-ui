import { css } from "lit";

export const timelineItemStyles = css`
  :host {
    --_gk-tl-dot: 12px;
    --_gk-tl-rail: 24px;
    --_gk-tl-gap: 12px;
    --_gk-tl-line-height: 1.5rem;
    --_gk-tl-color: var(--gk-color-text-muted, rgb(118, 124, 130));

    display: block;
    flex: none;
    min-width: 0;
    box-sizing: border-box;
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    color: var(--gk-color-text, rgb(31, 34, 37));
  }

  :host([size="sm"]) {
    --_gk-tl-dot: 10px;
    --_gk-tl-rail: 20px;
    --_gk-tl-gap: 10px;
    --_gk-tl-line-height: 1.25rem;
  }

  :host([hidden]) {
    display: none;
  }

  :host([type="brand"]) {
    --_gk-tl-color: var(--gk-color-brand, rgb(242, 206, 94));
  }

  :host([type="success"]) {
    --_gk-tl-color: var(--gk-color-success, #18a058);
  }

  :host([type="warning"]) {
    --_gk-tl-color: var(--gk-color-warning, #f0a020);
  }

  :host([type="danger"]) {
    --_gk-tl-color: var(--gk-color-danger, #d03050);
  }

  [hidden] {
    display: none !important;
  }

  [part="base"] {
    display: flex;
    align-items: stretch;
    gap: var(--_gk-tl-gap);
    min-width: 0;
  }

  /* Dot + connecting line. Purely decorative. */
  [part="rail"] {
    display: flex;
    flex: none;
    flex-direction: column;
    align-items: center;
    width: var(--_gk-tl-rail);
  }

  [part="dot"] {
    box-sizing: border-box;
    display: block;
    flex: none;
    width: var(--_gk-tl-dot);
    height: var(--_gk-tl-dot);
    margin-block-start: calc((var(--_gk-tl-line-height) - var(--_gk-tl-dot)) / 2);
    border: 2px solid var(--_gk-tl-color);
    border-radius: 50%;
    background: var(--_gk-tl-color);
  }

  :host([hollow]) [part="dot"] {
    background: transparent;
  }

  /* A slotted dot replaces the circle entirely. */
  [part="dot"].custom {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: auto;
    min-width: var(--_gk-tl-rail);
    height: var(--_gk-tl-line-height);
    margin-block-start: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    color: var(--_gk-tl-color);
  }

  [part="line"] {
    flex: 1 1 auto;
    width: 2px;
    min-height: 8px;
    margin-block-start: 4px;
    border-radius: 2px;
    background: var(--gk-color-border, rgb(224, 224, 230));
  }

  [part="content"] {
    flex: 1 1 auto;
    min-width: 0;
    padding-block-end: 24px;
  }

  :host([size="sm"]) [part="content"] {
    padding-block-end: 16px;
  }

  :host([last]) [part="content"] {
    padding-block-end: 0;
  }

  [part="body"] {
    display: block;
    font-size: 0.875rem;
    line-height: var(--_gk-tl-line-height);
    overflow-wrap: anywhere;
  }

  :host([size="sm"]) [part="body"] {
    font-size: 0.8125rem;
  }

  [part="timestamp"] {
    display: block;
    font-size: 0.8125rem;
    line-height: 1.25rem;
    color: var(--gk-color-text-muted, rgb(118, 124, 130));
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }

  :host([size="sm"]) [part="timestamp"] {
    font-size: 0.75rem;
    line-height: 1.125rem;
  }

  [part="timestamp"].top {
    margin-block-end: 2px;
  }

  [part="timestamp"].bottom {
    margin-block-start: 2px;
  }
`;
