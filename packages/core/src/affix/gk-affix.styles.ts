import { css } from "lit";

export const affixStyles = css`
  :host {
    display: block;
  }

  [part="placeholder"] {
    display: block;
  }

  [part="base"] {
    display: block;
  }

  :host([affixed]) [part="base"] {
    position: fixed;
    z-index: 100;
  }
`;
