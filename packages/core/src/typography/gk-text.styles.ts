import { css } from "lit";

export const textStyles = css`
  :host {
    display: inline;
    color: var(--gk-color-text, rgb(31, 34, 37));
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    font-size: var(--gk-font-size-md, 1rem);
    line-height: 1.6;
  }

  :host([type="secondary"]) {
    color: var(--gk-color-text-muted, rgb(118, 124, 130));
  }

  :host([type="success"]) {
    color: var(--gk-color-success, #18a058);
  }

  :host([type="warning"]) {
    color: var(--gk-color-warning, #f0a020);
  }

  :host([type="error"]) {
    color: var(--gk-color-danger, #d03050);
  }

  :host([strong]) {
    font-weight: var(--gk-font-weight-semibold, 600);
  }

  :host([italic]) {
    font-style: italic;
  }

  :host([underline]) [part="base"] {
    text-decoration: underline;
  }

  :host([delete]) [part="base"] {
    text-decoration: line-through;
  }

  :host([code]) [part="base"] {
    padding: 0.1em 0.35em;
    border-radius: var(--gk-radius-sm, 0.375rem);
    background: var(--gk-color-code-bg, rgb(244, 244, 248));
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.9em;
  }

  [part="base"] {
    color: inherit;
    font: inherit;
  }

  [part="base"].is-ellipsis {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    vertical-align: bottom;
  }
`;
