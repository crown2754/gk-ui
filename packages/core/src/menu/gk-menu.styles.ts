import { css } from "lit";

export const menuStyles = css`
  :host {
    display: block;
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    color: var(--gk-color-text, rgb(31, 34, 37));
  }

  :host([hidden]) {
    display: none;
  }

  [part="base"] {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  :host([mode="horizontal"]) [part="base"] {
    flex-direction: row;
    align-items: stretch;
    gap: 4px;
    border-bottom: 1px solid var(--gk-color-border, rgb(224, 224, 230));
  }

  :host([mode="horizontal"]) ::slotted(*) {
    flex: none;
  }
`;
