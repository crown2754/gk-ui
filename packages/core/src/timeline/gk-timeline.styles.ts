import { css } from "lit";

export const timelineStyles = css`
  :host {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    min-width: 0;
    box-sizing: border-box;
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    color: var(--gk-color-text, rgb(31, 34, 37));
  }

  /* Visual order is flipped; DOM (and reading) order is unchanged. */
  :host([reverse]) {
    flex-direction: column-reverse;
  }

  :host([hidden]) {
    display: none;
  }

  slot {
    display: contents;
  }
`;
