import { css } from "lit";

export const pStyles = css`
  :host {
    display: block;
    color: var(--gk-color-text, rgb(31, 34, 37));
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    font-size: var(--gk-font-size-md, 1rem);
    line-height: 1.7;
  }

  [part="base"] {
    margin: 0 0 1em;
    color: inherit;
    font: inherit;
  }

  :host(:last-child) [part="base"] {
    margin-bottom: 0;
  }
`;
