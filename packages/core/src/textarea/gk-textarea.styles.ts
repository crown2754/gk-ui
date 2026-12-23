import { css } from "lit";

export const textareaStyles = css`
  :host {
    display: block;
    width: 100%;
    max-width: 100%;
  }

  :host([resize="horizontal"]),
  :host([resize="both"]) {
    display: inline-block;
    width: auto;
    vertical-align: middle;
  }

  [part="base"] {
    position: relative;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    width: 100%;
    margin: 0;
    background: var(--gk-color-surface, #fff);
    /* Use on-surface so dark-mode chrome text tokens don't wash out field text */
    color: var(--gk-color-on-surface, rgb(31, 34, 37));
    caret-color: var(--gk-color-on-surface, rgb(31, 34, 37));
    border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
    color-scheme: light;
    border-radius: var(--gk-radius-sm, 0.375rem);
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    font-weight: var(--gk-font-weight-medium, 500);
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }

  :host([resize="horizontal"]) [part="base"],
  :host([resize="both"]) [part="base"] {
    width: auto;
  }

  :host([size="sm"]) [part="base"] {
    font-size: 14px;
  }

  :host([size="md"]) [part="base"],
  :host(:not([size])) [part="base"] {
    font-size: 14px;
  }

  :host([size="lg"]) [part="base"] {
    font-size: 15px;
  }

  [part="base"]:focus-within {
    outline: 2px solid var(--gk-color-focus-ring, rgb(242, 206, 94));
    outline-offset: 2px;
    border-color: var(--gk-color-focus-ring, rgb(242, 206, 94));
  }

  :host([status="success"]) [part="base"] {
    border-color: var(--gk-color-success, #18a058);
  }
  :host([status="warning"]) [part="base"] {
    border-color: var(--gk-color-warning, #f0a020);
  }
  :host([status="error"]) [part="base"] {
    border-color: var(--gk-color-danger, #d03050);
  }

  :host([status="success"]) [part="base"]:focus-within {
    border-color: var(--gk-color-success, #18a058);
    outline-color: var(--gk-color-success, #18a058);
  }
  :host([status="warning"]) [part="base"]:focus-within {
    border-color: var(--gk-color-warning, #f0a020);
    outline-color: var(--gk-color-warning, #f0a020);
  }
  :host([status="error"]) [part="base"]:focus-within {
    border-color: var(--gk-color-danger, #d03050);
    outline-color: var(--gk-color-danger, #d03050);
  }

  :host([disabled]) [part="base"] {
    opacity: 0.5;
    cursor: not-allowed;
  }

  [part="textarea"] {
    box-sizing: border-box;
    display: block;
    flex: 1;
    width: 100%;
    min-width: 0;
    margin: 0;
    padding: 8px 14px;
    border: 0;
    background: transparent;
    color: inherit;
    -webkit-text-fill-color: currentColor;
    font: inherit;
    line-height: 1.4;
    outline: none;
    resize: vertical;
  }

  :host([size="sm"]) [part="textarea"] {
    padding: 8px 10px;
  }

  :host([size="lg"]) [part="textarea"] {
    padding: 8px 18px;
  }

  :host([resize="none"]) [part="textarea"] {
    resize: none;
  }
  :host([resize="vertical"]) [part="textarea"] {
    resize: vertical;
  }
  :host([resize="horizontal"]) [part="textarea"] {
    resize: horizontal;
    width: auto;
    min-width: 12rem;
  }
  :host([resize="both"]) [part="textarea"] {
    resize: both;
    width: auto;
    min-width: 12rem;
  }

  :host([autosize]) [part="textarea"] {
    resize: none;
    overflow-y: hidden;
  }

  [part="base"][data-has-clear] [part="textarea"] {
    padding-right: 34px;
  }

  [part="textarea"]::placeholder {
    color: var(--gk-color-on-surface-muted, rgb(118, 124, 130));
    -webkit-text-fill-color: var(--gk-color-on-surface-muted, rgb(118, 124, 130));
    opacity: 1;
  }

  [part="textarea"]:disabled {
    cursor: not-allowed;
  }

  [part="count"] {
    display: block;
    padding: 0 14px 6px;
    text-align: right;
    font-size: 12px;
    line-height: 1.2;
    color: var(--gk-color-on-surface-muted, rgb(118, 124, 130));
    font-variant-numeric: tabular-nums;
    user-select: none;
  }

  :host([size="sm"]) [part="count"] {
    padding-left: 10px;
    padding-right: 10px;
  }

  :host([size="lg"]) [part="count"] {
    padding-left: 18px;
    padding-right: 18px;
  }

  [part="count"][data-over] {
    color: var(--gk-color-danger, #d03050);
  }

  [part="clear"] {
    position: absolute;
    top: 8px;
    right: 8px;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--gk-color-on-surface-muted, rgb(118, 124, 130));
    cursor: pointer;
    font-size: 1em;
    line-height: 1;
    opacity: 0.7;
  }

  [part="clear"]:hover {
    opacity: 1;
  }

  [part="clear"]:focus-visible {
    outline: 2px solid var(--gk-color-focus-ring, rgb(242, 206, 94));
    outline-offset: 1px;
    border-radius: 50%;
  }

  [part="clear"] svg {
    display: block;
    width: 1.1em;
    height: 1.1em;
    fill: currentColor;
  }

  :host([disabled]) [part="clear"] {
    pointer-events: none;
  }
`;
