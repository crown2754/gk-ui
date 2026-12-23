import { css } from "lit";

export const timePickerStyles = css`
  :host {
    display: inline-block;
    vertical-align: middle;
    box-sizing: border-box;
    width: 10rem;
    max-width: 100%;
  }

  :host([format="HH:mm"]) {
    width: 8.5rem;
  }

  [part="base"] {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    gap: var(--gk-space-2, 0.5rem);
    width: 100%;
    margin: 0;
    background: var(--gk-color-surface, #fff);
    color: var(--gk-color-on-surface, rgb(31, 34, 37));
    border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
    color-scheme: light;
    border-radius: var(--gk-radius-sm, 0.375rem);
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    font-weight: var(--gk-font-weight-medium, 500);
    transition: border-color 150ms ease, box-shadow 150ms ease;
    cursor: pointer;
  }

  :host([size="sm"]) [part="base"] {
    min-height: 28px;
    padding: 0 10px;
    font-size: 14px;
  }

  :host([size="md"]) [part="base"],
  :host(:not([size])) [part="base"] {
    min-height: 34px;
    padding: 0 14px;
    font-size: 14px;
  }

  :host([size="lg"]) [part="base"] {
    min-height: 40px;
    padding: 0 18px;
    font-size: 15px;
  }

  :host([round]) [part="base"] {
    border-radius: var(--gk-radius-pill, 9999px);
  }

  [part="base"]:focus-within {
    outline: 2px solid var(--gk-color-focus-ring, rgb(242, 206, 94));
    outline-offset: 2px;
    border-color: var(--gk-color-focus-ring, rgb(242, 206, 94));
  }

  :host([status="success"]) [part="base"] {
    border-color: var(--gk-color-success, #18a058);
  }
  :host([status="warning"]) [part="base"] {
    border-color: var(--gk-color-warning, #f0a020);
  }
  :host([status="error"]) [part="base"] {
    border-color: var(--gk-color-danger, #d03050);
  }

  :host([disabled]) [part="base"] {
    opacity: 0.55;
    cursor: not-allowed;
  }

  [part="input"] {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  [part="input"][data-empty] {
    color: var(--gk-color-on-surface-muted, rgb(118, 124, 130));
  }

  [part="suffix"] {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--gk-color-on-surface-muted, rgb(118, 124, 130));
  }

  [part="clear"] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    cursor: pointer;
  }

  [part="clear"] svg,
  [part="suffix"] > svg {
    display: block;
    width: 1em;
    height: 1em;
    fill: currentColor;
  }
`;

export const TIME_PICKER_PANEL_STYLE_ID = "gk-time-picker-panel-style";

export const timePickerPanelCssText = `
.gk-time-picker-panel {
  position: fixed;
  z-index: 4000;
  box-sizing: border-box;
  min-width: 180px;
  padding: 8px;
  background: var(--gk-color-surface-elevated, #fff);
  color: var(--gk-color-on-surface, rgb(31, 34, 37));
  border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
  border-radius: var(--gk-radius-md, 0.5rem);
  box-shadow: 0 4px 16px color-mix(in srgb, #000 12%, transparent);
  font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
  font-size: 14px;
  color-scheme: light;
}
.gk-time-picker-panel .gk-tp-cols {
  display: flex;
  gap: 4px;
}
.gk-time-picker-panel .gk-tp-col {
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: 12rem;
  overflow: auto;
  min-width: 3rem;
}
.gk-time-picker-panel .gk-tp-col button {
  box-sizing: border-box;
  margin: 0;
  padding: 6px 8px;
  border: 0;
  border-radius: var(--gk-radius-sm, 0.375rem);
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
  line-height: 1.2;
}
.gk-time-picker-panel .gk-tp-col button:hover {
  background: color-mix(in srgb, var(--gk-color-brand, rgb(242, 206, 94)) 18%, transparent);
}
.gk-time-picker-panel .gk-tp-col button[data-selected],
.gk-time-picker-panel .gk-tp-col button.is-selected {
  background: var(--gk-color-brand, rgb(242, 206, 94));
  color: var(--gk-color-brand-on, rgb(31, 34, 37));
}
`;
