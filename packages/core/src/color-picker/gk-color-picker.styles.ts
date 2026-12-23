import { css } from "lit";

export const colorPickerStyles = css`
  :host {
    display: inline-block;
    vertical-align: middle;
    box-sizing: border-box;
    width: 10rem;
    max-width: 100%;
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

  [part="swatch"] {
    flex-shrink: 0;
    width: 1.1em;
    height: 1.1em;
    border-radius: 3px;
    border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
    background: var(--gk-color-picker-swatch, transparent);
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
`;

export const COLOR_PICKER_PANEL_STYLE_ID = "gk-color-picker-panel-style";

export const colorPickerPanelCssText = `
.gk-color-picker-panel {
  position: fixed;
  z-index: 4000;
  box-sizing: border-box;
  width: 16rem;
  padding: 12px;
  background: var(--gk-color-surface-elevated, #fff);
  color: var(--gk-color-on-surface, rgb(31, 34, 37));
  border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
  border-radius: var(--gk-radius-md, 0.5rem);
  box-shadow: 0 4px 16px color-mix(in srgb, #000 12%, transparent);
  font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
  font-size: 14px;
  color-scheme: light;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.gk-color-picker-panel input[type="color"] {
  width: 100%;
  height: 2.25rem;
  padding: 0;
  border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
  border-radius: var(--gk-radius-sm, 0.375rem);
  background: var(--gk-color-surface, #fff);
  cursor: pointer;
}
.gk-color-picker-panel input[part="hex"] {
  box-sizing: border-box;
  width: 100%;
  margin: 0;
  padding: 6px 8px;
  border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
  border-radius: var(--gk-radius-sm, 0.375rem);
  background: var(--gk-color-surface, #fff);
  color: inherit;
  font: inherit;
}
.gk-color-picker-panel input[part="hex"]:focus {
  outline: 2px solid var(--gk-color-focus-ring, rgb(242, 206, 94));
  outline-offset: 1px;
}
.gk-color-picker-panel .gk-cp-presets {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 6px;
}
.gk-color-picker-panel .gk-cp-presets button {
  width: 100%;
  aspect-ratio: 1;
  margin: 0;
  padding: 0;
  border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
  border-radius: 4px;
  cursor: pointer;
}
`;
