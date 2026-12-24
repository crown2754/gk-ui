import { css } from "lit";

export const backTopStyles = css`
  :host {
    position: fixed;
    z-index: 120;
    right: var(--gk-back-top-right, 40px);
    bottom: var(--gk-back-top-bottom, 40px);
    display: none;
  }

  :host([visible]) {
    display: block;
  }

  [part="base"] {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin: 0;
    padding: 0;
    border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
    border-radius: 999px;
    background: var(--gk-color-surface, #fff);
    color: var(--gk-color-on-surface, rgb(31, 34, 37));
    box-shadow: var(--gk-shadow-md, 0 4px 12px rgb(28 25 23 / 0.12));
    cursor: pointer;
    color-scheme: light;
  }

  [part="base"]:hover {
    background: var(--gk-color-brand, rgb(242, 206, 94));
    color: var(--gk-color-brand-on, rgb(31, 34, 37));
  }

  [part="base"]:focus-visible {
    outline: 2px solid var(--gk-color-focus-ring, rgb(242, 206, 94));
    outline-offset: 2px;
  }

  [part="base"] svg {
    width: 18px;
    height: 18px;
    fill: currentColor;
  }
`;
