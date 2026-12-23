import { css } from "lit";

export const collapseItemStyles = css`
  :host {
    display: block;
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    color: var(--gk-color-text, rgb(31, 34, 37));
  }

  [part="header"] {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-height: var(--_gk-collapse-header-height, 44px);
    margin: 0;
    padding: 0 16px;
    border: 0;
    background: transparent;
    color: var(--gk-color-text, rgb(31, 34, 37));
    font: inherit;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.4;
    text-align: left;
    cursor: pointer;
    transition: background-color 150ms ease;
  }

  [part="header"]:hover:not(:disabled) {
    background: var(--gk-color-button-default, rgba(46, 51, 56, 0.05));
  }

  [part="header"]:focus-visible {
    outline: 2px solid var(--gk-color-focus-ring, rgb(242, 206, 94));
    outline-offset: -2px;
  }

  [part="header"]:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  [part="title"] {
    flex: 1 1 auto;
    min-width: 0;
  }

  [part="extra"] {
    display: inline-flex;
    align-items: center;
    flex: 0 0 auto;
    color: var(--gk-color-text-muted, rgb(118, 124, 130));
    font-weight: 400;
  }

  [part="chevron"] {
    flex: 0 0 auto;
    width: 16px;
    height: 16px;
    color: var(--gk-color-text-muted, rgb(118, 124, 130));
    transition: transform 200ms ease;
  }

  [part="header"][aria-expanded="true"] [part="chevron"] {
    transform: rotate(90deg);
  }

  .panel {
    display: grid;
    grid-template-rows: 0fr;
    visibility: hidden;
    transition:
      grid-template-rows 200ms ease,
      visibility 0s linear 200ms;
  }

  .panel.open {
    grid-template-rows: 1fr;
    visibility: visible;
    transition:
      grid-template-rows 200ms ease,
      visibility 0s linear 0s;
  }

  .clip {
    min-height: 0;
    overflow: hidden;
  }

  [part="body"] {
    box-sizing: border-box;
    padding: 12px 16px;
    color: var(--gk-color-text, rgb(31, 34, 37));
    font-size: 14px;
    line-height: 1.5;
  }

  @media (prefers-reduced-motion: reduce) {
    [part="header"],
    [part="chevron"],
    .panel,
    .panel.open {
      transition: none;
    }
  }
`;
