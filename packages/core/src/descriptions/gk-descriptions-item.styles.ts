import { css } from "lit";

export const descriptionsItemStyles = css`
  :host {
    display: flex;
    flex-direction: var(--_item-direction, row);
    gap: var(--_item-gap, 8px);
    box-sizing: border-box;
    min-width: 0;
    background: var(--_item-bg, transparent);
    font-family: inherit;
    color: var(--gk-color-text, rgb(31, 34, 37));
  }

  :host([hidden]) {
    display: none;
  }

  [part="label"] {
    flex: none;
    box-sizing: border-box;
    width: var(--_label-width, var(--_label-default, auto));
    max-width: 100%;
    padding: var(--_label-pad, 0);
    background: var(--_label-bg, transparent);
    color: var(--_label-color, var(--gk-color-text-muted, rgb(118, 124, 130)));
    font-weight: 500;
    overflow-wrap: anywhere;
  }

  [part="label"][hidden] {
    display: none;
  }

  [part="label"]::after {
    content: var(--_colon, "");
  }

  [part="value"] {
    flex: var(--_value-flex, 1 1 0);
    box-sizing: border-box;
    min-width: 0;
    padding: var(--_value-pad, 0);
    overflow-wrap: anywhere;
  }
`;
