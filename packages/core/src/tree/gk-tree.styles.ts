import { css } from "lit";

export const treeStyles = css`
  :host {
    display: block;
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    color: var(--gk-color-text, rgb(31, 34, 37));
    font-size: 14px;
  }

  :host([hidden]) {
    display: none;
  }

  [part="tree"] {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  [role="group"] {
    margin: 0;
    padding: 0 0 0 1.25rem;
    list-style: none;
  }

  [part="node"] {
    display: flex;
    align-items: center;
    gap: 4px;
    min-height: 28px;
  }

  [part="switcher"] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--gk-color-text-muted, rgb(118, 124, 130));
    cursor: pointer;
  }

  [part="switcher"].is-leaf {
    visibility: hidden;
  }

  [part="switcher"].is-open {
    transform: rotate(90deg);
  }

  [part="label"] {
    margin: 0;
    padding: 2px 6px;
    border: 0;
    border-radius: var(--gk-radius-sm, 0.375rem);
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
  }

  [part="label"].is-selected {
    background: color-mix(in srgb, var(--gk-color-brand, rgb(242, 206, 94)) 28%, transparent);
  }

  [part="label"]:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  [part="label"]:focus-visible,
  [part="switcher"]:focus-visible {
    outline: 2px solid var(--gk-color-brand-pressed, rgb(201, 168, 58));
    outline-offset: 1px;
  }
`;
