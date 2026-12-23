import { css } from "lit";

export const rowStyles = css`
  :host {
    --gk-row-gutter: 0px;
    box-sizing: border-box;
    display: flex;
    flex-flow: row wrap;
    justify-content: flex-start;
    align-items: flex-start;
    /* Negative margin cancels the half-gutter padding of the outer columns,
       so 24 spans fill exactly one row. */
    margin-inline: calc(var(--gk-row-gutter, 0px) / -2);
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
  }

  :host([nowrap]) {
    flex-wrap: nowrap;
  }

  :host([justify="start"]) {
    justify-content: flex-start;
  }

  :host([justify="center"]) {
    justify-content: center;
  }

  :host([justify="end"]) {
    justify-content: flex-end;
  }

  :host([justify="space-between"]) {
    justify-content: space-between;
  }

  :host([justify="space-around"]) {
    justify-content: space-around;
  }

  :host([justify="space-evenly"]) {
    justify-content: space-evenly;
  }

  :host([align="top"]) {
    align-items: flex-start;
  }

  :host([align="middle"]) {
    align-items: center;
  }

  :host([align="bottom"]) {
    align-items: flex-end;
  }

  :host([align="stretch"]) {
    align-items: stretch;
  }
`;
