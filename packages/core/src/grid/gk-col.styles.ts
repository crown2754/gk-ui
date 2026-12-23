import { css } from "lit";

export const colStyles = css`
  :host {
    --_gk-col-span: 24;
    --_gk-col-offset: 0;
    --_gk-col-order: 0;
    box-sizing: border-box;
    display: block;
    flex: 0 0 calc(var(--_gk-col-span) / 24 * 100%);
    max-width: calc(var(--_gk-col-span) / 24 * 100%);
    min-width: 0;
    margin-inline-start: calc(var(--_gk-col-offset) / 24 * 100%);
    padding-inline: calc(var(--gk-row-gutter, 0px) / 2);
    order: var(--_gk-col-order);
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
  }

  :host([data-gk-hidden]) {
    display: none;
  }
`;
