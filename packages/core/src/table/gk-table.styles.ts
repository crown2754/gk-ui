import { css } from "lit";

export const tableStyles = css`
  :host {
    display: block;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    color: var(--gk-color-text, rgb(31, 34, 37));
    --_bg: var(--gk-table-bg, var(--gk-color-surface-elevated, #ffffff));
    --_border: var(--gk-color-border, rgb(224, 224, 230));
    --_head-bg: color-mix(in srgb, var(--gk-color-text, rgb(31, 34, 37)) 5%, var(--_bg));
    --_stripe-bg: color-mix(in srgb, var(--gk-color-text, rgb(31, 34, 37)) 3%, var(--_bg));
    --_hover-bg: color-mix(in srgb, var(--gk-color-text, rgb(31, 34, 37)) 7%, var(--_bg));
    --_selected-bg: color-mix(
      in srgb,
      var(--gk-color-brand, rgb(242, 206, 94)) 16%,
      var(--_bg)
    );
    --_current-bg: color-mix(
      in srgb,
      var(--gk-color-brand, rgb(242, 206, 94)) 28%,
      var(--_bg)
    );
    --_pad-y: 10px;
    --_pad-x: 14px;
    --_font-size: 14px;
  }

  :host([size="sm"]) {
    --_pad-y: 6px;
    --_pad-x: 10px;
    --_font-size: 13px;
  }

  :host([size="lg"]) {
    --_pad-y: 14px;
    --_pad-x: 16px;
    --_font-size: 15px;
  }

  :host([hidden]) {
    display: none;
  }

  [part="wrapper"] {
    box-sizing: border-box;
    overflow: auto;
    background: var(--_bg);
  }

  :host([bordered]) [part="wrapper"] {
    border: 1px solid var(--_border);
    border-radius: var(--gk-radius-md, 0.5rem);
  }

  table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    font-size: var(--_font-size);
    line-height: 1.5;
  }

  th,
  td {
    box-sizing: border-box;
    padding: var(--_pad-y) var(--_pad-x);
    text-align: left;
    vertical-align: middle;
    border-bottom: 1px solid var(--_border);
    overflow-wrap: anywhere;
  }

  th {
    position: sticky;
    top: 0;
    z-index: 1;
    background: var(--_head-bg);
    font-weight: 600;
    white-space: nowrap;
  }

  th.align-center,
  td.align-center {
    text-align: center;
  }

  th.align-right,
  td.align-right {
    text-align: right;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  /* Row backgrounds go through --_row-bg so stripe / hover / selected / current
     stack by source order instead of fighting over selector specificity. */
  tbody td {
    background: var(--_row-bg, transparent);
  }

  tbody tr.data-row.stripe-row {
    --_row-bg: var(--_stripe-bg);
  }

  tbody tr.data-row:hover {
    --_row-bg: var(--_hover-bg);
  }

  tbody tr.data-row.selected {
    --_row-bg: var(--_selected-bg);
  }

  tbody tr.data-row.current {
    --_row-bg: var(--_current-bg);
  }

  tbody tr.data-row.interactive {
    cursor: pointer;
  }

  tbody tr.data-row.interactive:focus-visible {
    outline: 2px solid var(--gk-color-brand-pressed, rgb(201, 168, 58));
    outline-offset: -2px;
  }

  th.selection-cell,
  td.selection-cell {
    width: 44px;
    min-width: 44px;
    padding-left: 0;
    padding-right: 0;
    text-align: center;
  }

  th.selection-cell gk-checkbox,
  td.selection-cell gk-checkbox {
    vertical-align: middle;
  }

  .th-inner {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    max-width: 100%;
  }

  th.align-center .th-inner {
    justify-content: center;
    width: 100%;
  }

  th.align-right .th-inner {
    justify-content: flex-end;
    width: 100%;
  }

  .filter-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: 4px;
    background: none;
    color: var(--gk-color-text-muted, rgb(118, 124, 130));
    cursor: pointer;
  }

  .filter-button:hover,
  .filter-button.is-active {
    color: var(--gk-color-brand-pressed, rgb(201, 168, 58));
  }

  .filter-button:focus-visible {
    outline: 2px solid var(--gk-color-brand-pressed, rgb(201, 168, 58));
    outline-offset: 1px;
  }

  tfoot td {
    position: sticky;
    bottom: 0;
    z-index: 1;
    background: var(--_head-bg);
    font-weight: 600;
    border-top: 1px solid var(--_border);
    border-bottom: none;
  }

  tfoot td.fixed {
    z-index: 3;
  }

  [part="footer"] {
    box-sizing: border-box;
    padding: 12px 0 0;
  }

  [part="footer"][hidden] {
    display: none;
  }

  .sort-button {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin: 0;
    padding: 0;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  th.align-center .sort-button {
    justify-content: center;
  }

  th.align-right .sort-button {
    justify-content: flex-end;
  }

  .sort-button:focus-visible {
    outline: 2px solid var(--gk-color-brand-pressed, rgb(201, 168, 58));
    outline-offset: 2px;
    border-radius: 2px;
  }

  .sort-icon {
    display: inline-flex;
    flex: none;
  }

  .sort-icon path {
    fill: var(--gk-color-text-muted, rgb(118, 124, 130));
    opacity: 0.55;
  }

  .sort-button:hover .sort-icon path {
    opacity: 0.9;
  }

  .sort-button.is-ascend .sort-icon .up,
  .sort-button.is-descend .sort-icon .down {
    fill: var(--gk-color-brand-pressed, rgb(201, 168, 58));
    opacity: 1;
  }

  :host([bordered]) th:not(:last-child),
  :host([bordered]) td:not(:last-child) {
    border-right: 1px solid var(--_border);
  }

  :host([bordered]) tbody tr:last-child td {
    border-bottom: none;
  }

  td.state-cell {
    padding: 0;
  }

  .skeleton-cell {
    display: block;
  }

  .empty {
    display: flex;
    justify-content: center;
  }

  table.has-fixed {
    min-width: max-content;
  }

  /* Fixed columns: opaque background so scrolled content does not show through. */
  th.fixed,
  td.fixed {
    position: sticky;
  }

  th.fixed {
    z-index: 3;
  }

  tbody td.fixed {
    z-index: 2;
    background: var(--_row-bg, var(--_bg));
  }

  .shadow-left .fixed-left-last {
    box-shadow: 6px 0 6px -4px rgba(0, 0, 0, 0.28);
  }

  .shadow-right .fixed-right-first {
    box-shadow: -6px 0 6px -4px rgba(0, 0, 0, 0.28);
  }

  th.expand-cell,
  td.expand-cell {
    width: 40px;
    min-width: 40px;
    padding-left: 0;
    padding-right: 0;
    text-align: center;
  }

  .expand-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: 4px;
    background: none;
    color: var(--gk-color-text-muted, rgb(118, 124, 130));
    cursor: pointer;
  }

  .expand-button:hover {
    color: var(--gk-color-text, rgb(31, 34, 37));
    background: color-mix(in srgb, var(--gk-color-text, rgb(31, 34, 37)) 8%, transparent);
  }

  .expand-button:focus-visible {
    outline: 2px solid var(--gk-color-brand-pressed, rgb(201, 168, 58));
    outline-offset: 1px;
  }

  .expand-button svg {
    transition: transform 0.15s ease;
  }

  .expand-button.is-open svg {
    transform: rotate(90deg);
  }

  tbody tr.expand-row td {
    padding: 0;
    background: color-mix(in srgb, var(--gk-color-text, rgb(31, 34, 37)) 3%, var(--_bg));
  }

  .expand-content {
    box-sizing: border-box;
    padding: var(--_pad-y) var(--_pad-x);
  }

  @media (prefers-reduced-motion: reduce) {
    .expand-button svg {
      transition: none;
    }
  }

  table.has-resizable {
    table-layout: fixed;
  }

  .resize-handle {
    position: absolute;
    top: 0;
    right: -4px;
    bottom: 0;
    z-index: 4;
    width: 9px;
    cursor: col-resize;
    touch-action: none;
    outline: none;
  }

  .resize-handle::after {
    content: "";
    position: absolute;
    top: 25%;
    bottom: 25%;
    left: 4px;
    width: 1px;
    background: var(--_border);
    transition: background-color 0.15s ease, top 0.15s ease, bottom 0.15s ease;
  }

  .resize-handle:hover::after,
  .resize-handle:focus-visible::after,
  .resize-handle.is-dragging::after {
    top: 15%;
    bottom: 15%;
    width: 2px;
    left: 3px;
    background: var(--gk-color-brand-pressed, rgb(201, 168, 58));
  }

`;
