import { css } from "lit";

export const titleStyles = css`
  :host {
    display: block;
    color: var(--gk-color-text, rgb(31, 34, 37));
    font-family: var(--gk-font-family-display, "Fraunces", Georgia, serif);
    font-weight: var(--gk-font-weight-semibold, 600);
    line-height: var(--gk-line-height-tight, 1.25);
  }

  [part="base"] {
    margin: 0;
    font: inherit;
    color: inherit;
  }

  :host([level="1"]),
  :host(:not([level])) {
    font-size: 2rem;
  }

  :host([level="2"]) {
    font-size: 1.625rem;
  }

  :host([level="3"]) {
    font-size: 1.375rem;
  }

  :host([level="4"]) {
    font-size: 1.125rem;
  }

  :host([level="5"]) {
    font-size: 1rem;
  }

  :host([level="6"]) {
    font-size: 0.875rem;
  }
`;
