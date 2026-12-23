import { css } from "lit";

export const spaceStyles = css`
  :host {
    box-sizing: border-box;
    display: inline-flex;
    vertical-align: top;
    max-width: 100%;
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
  }

  :host([fill]) {
    display: flex;
    width: 100%;
  }

  [part="base"] {
    --_gap: 12px;
    --_gk-space-divider-color: color-mix(
      in srgb,
      var(--gk-color-text, rgb(31, 34, 37)) 14%,
      transparent
    );
    box-sizing: border-box;
    display: flex;
    flex: 1 1 auto;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
    gap: var(--_gap);
    min-width: 0;
  }

  :host([size="sm"]) [part="base"] {
    --_gap: 8px;
  }

  :host([size="md"]) [part="base"] {
    --_gap: 12px;
  }

  :host([size="lg"]) [part="base"] {
    --_gap: 16px;
  }

  :host([direction="vertical"]) [part="base"] {
    flex-direction: column;
    align-items: stretch;
  }

  :host([wrap]) [part="base"] {
    flex-wrap: wrap;
  }

  :host([align="start"]) [part="base"] {
    align-items: flex-start;
  }

  :host([align="center"]) [part="base"] {
    align-items: center;
  }

  :host([align="end"]) [part="base"] {
    align-items: flex-end;
  }

  :host([align="baseline"]) [part="base"] {
    align-items: baseline;
  }

  :host([align="stretch"]) [part="base"] {
    align-items: stretch;
  }

  /* Divider: the gap is replaced by half-gap spacing on each side of a line. */
  :host([divider]) [part="base"] {
    gap: 0;
  }

  :host([divider]) ::slotted(*:not(:last-child)) {
    margin-inline-end: calc(var(--_gap) / 2);
    padding-inline-end: calc(var(--_gap) / 2);
    border-inline-end: 1px solid var(--_gk-space-divider-color);
  }

  :host([divider][direction="vertical"]) ::slotted(*:not(:last-child)) {
    margin-inline-end: 0;
    padding-inline-end: 0;
    border-inline-end: 0;
    margin-block-end: calc(var(--_gap) / 2);
    padding-block-end: calc(var(--_gap) / 2);
    border-block-end: 1px solid var(--_gk-space-divider-color);
  }
`;
