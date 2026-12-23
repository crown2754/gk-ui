import { css } from "lit";

export const descriptionsStyles = css`
  :host {
    display: block;
    box-sizing: border-box;
    min-width: 0;
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    color: var(--gk-color-text, rgb(31, 34, 37));
    --_bg: var(--gk-descriptions-bg, var(--gk-color-surface-elevated, #ffffff));
    --_border: var(--gk-color-border, rgb(224, 224, 230));
    --_label-color: var(--gk-color-text-muted, rgb(118, 124, 130));
    --_font-size: 14px;
    --_pad-y: 10px;
    --_pad-x: 14px;
    --_row-gap: 12px;
    --_col-gap: 24px;
    --_item-direction: row;
    --_item-gap: 8px;
    --_item-bg: transparent;
    --_label-bg: transparent;
    --_label-pad: 0;
    --_value-pad: 0;
    --_colon: "";
  }

  :host([size="sm"]) {
    --_font-size: 13px;
    --_pad-y: 6px;
    --_pad-x: 10px;
    --_row-gap: 8px;
  }

  :host([size="lg"]) {
    --_font-size: 15px;
    --_pad-y: 14px;
    --_pad-x: 16px;
    --_row-gap: 16px;
  }

  :host([hidden]) {
    display: none;
  }

  :host([layout="vertical"]) {
    --_item-direction: column;
    --_item-gap: 4px;
    --_value-flex: 1 1 auto;
  }

  :host([colon]:not([bordered]):not([layout="vertical"])) {
    --_colon: ":";
  }

  :host([bordered]) {
    --_item-bg: var(--_bg);
    --_label-bg: color-mix(in srgb, var(--gk-color-text, rgb(31, 34, 37)) 4%, var(--_bg));
    --_label-pad: var(--_pad-y) var(--_pad-x);
    --_value-pad: var(--_pad-y) var(--_pad-x);
    --_item-gap: 0;
    --_label-default: 9em;
  }

  :host([bordered][layout="vertical"]) {
    --_label-default: auto;
  }

  [part="base"] {
    box-sizing: border-box;
    font-size: var(--_font-size);
    line-height: 1.5;
  }

  [part="header"] {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: var(--_row-gap);
  }

  [part="header"][hidden],
  [part="extra"][hidden] {
    display: none;
  }

  [part="title"] {
    min-width: 0;
    flex: 1 1 auto;
    font-size: calc(var(--_font-size) + 2px);
    font-weight: 600;
    line-height: 1.4;
  }

  [part="extra"] {
    flex: none;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: var(--_font-size);
  }

  [part="grid"] {
    display: grid;
    grid-template-columns: repeat(var(--_columns, 3), minmax(0, 1fr));
    column-gap: var(--_col-gap);
    row-gap: var(--_row-gap);
    align-items: start;
  }

  :host([bordered]) [part="grid"] {
    gap: 1px;
    align-items: stretch;
    background: var(--_border);
    border: 1px solid var(--_border);
    border-radius: var(--gk-radius-md, 0.5rem);
    overflow: hidden;
  }
`;
