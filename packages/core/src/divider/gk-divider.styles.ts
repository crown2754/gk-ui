import { css } from "lit";

export const dividerStyles = css`
  :host {
    --_gk-divider-color: color-mix(
      in srgb,
      var(--gk-color-text, rgb(31, 34, 37)) 14%,
      transparent
    );
    --_gk-divider-margin: 16px;
    --_gk-divider-v-margin: 8px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 16px;
    width: 100%;
    margin: var(--_gk-divider-margin) 0;
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    font-size: 14px;
    font-weight: 500;
    color: var(--gk-color-text-muted, rgb(118, 124, 130));
  }

  :host([size="sm"]) {
    --_gk-divider-margin: 8px;
    --_gk-divider-v-margin: 6px;
  }

  :host([size="lg"]) {
    --_gk-divider-margin: 24px;
    --_gk-divider-v-margin: 12px;
  }

  :host([direction="vertical"]) {
    display: inline-block;
    width: 0;
    height: 1em;
    margin: 0 var(--_gk-divider-v-margin);
    vertical-align: middle;
  }

  [part="line"] {
    box-sizing: border-box;
    flex: 1 1 0;
    min-width: 0;
    height: 0;
    border-top: 1px solid var(--_gk-divider-color);
  }

  :host([dashed]) [part="line"] {
    border-top-style: dashed;
  }

  :host([direction="vertical"]) [part="line"] {
    display: block;
    width: 0;
    height: 100%;
    border-top: 0;
    border-left: 1px solid var(--_gk-divider-color);
  }

  :host([direction="vertical"][dashed]) [part="line"] {
    border-left-style: dashed;
  }

  [part="label"] {
    display: block;
    flex: 0 0 auto;
    max-width: 100%;
    white-space: nowrap;
  }

  [part="label"][hidden] {
    display: none;
  }

  [part="line"][hidden] {
    display: none;
  }

  [part="line"].short {
    flex: 0 0 5%;
  }
`;
