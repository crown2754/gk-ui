import { css } from "lit";

export const notificationStyles = css`
  :host {
    /* Accent colour for the leading bar and icon; typed variants override it. */
    --gk-notification-accent: transparent;
    display: block;
    box-sizing: border-box;
    width: var(--gk-notification-width, 360px);
    max-width: 100%;
    pointer-events: auto;
    animation: gk-notification-in 220ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  :host([leaving]) {
    animation: gk-notification-out 180ms ease-in forwards;
  }

  :host([type="info"]) {
    --gk-notification-accent: var(--gk-color-info, #2080f0);
  }
  :host([type="success"]) {
    --gk-notification-accent: var(--gk-color-success, #18a058);
  }
  :host([type="warning"]) {
    --gk-notification-accent: var(--gk-color-warning, #f0a020);
  }
  :host([type="danger"]) {
    --gk-notification-accent: var(--gk-color-danger, #d03050);
  }

  [part="base"] {
    position: relative;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: var(--gk-space-3, 0.75rem);
    padding: var(--gk-space-4, 1rem) var(--gk-space-4, 1rem)
      var(--gk-space-4, 1rem) calc(var(--gk-space-4, 1rem) + 4px);
    overflow: hidden;
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    font-size: var(--gk-font-size-sm, 0.875rem);
    color: var(--gk-color-text, rgb(31, 34, 37));
    background: var(--gk-color-surface-elevated, #ffffff);
    border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
    border-radius: var(--gk-radius-md, 0.5rem);
    box-shadow: var(--gk-shadow-md, 0 4px 12px rgb(28 25 23 / 0.12));
  }

  [part="base"]::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 4px;
    background: var(--gk-notification-accent);
  }

  [part="icon"] {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    color: var(--gk-notification-accent);
  }

  [part="icon"][hidden] {
    display: none;
  }

  [part="icon"] svg {
    display: block;
    width: 1.375rem;
    height: 1.375rem;
    fill: currentColor;
  }

  [part="body"] {
    flex: 1;
    min-width: 0;
  }

  [part="title"] {
    font-size: var(--gk-font-size-md, 1rem);
    font-weight: var(--gk-font-weight-semibold, 600);
    line-height: 1.4;
    overflow-wrap: anywhere;
  }

  [part="title"] + [part="content"] {
    margin-top: var(--gk-space-1, 0.25rem);
  }

  [part="content"] {
    line-height: 1.5;
    overflow-wrap: anywhere;
    color: var(--gk-color-text-muted, rgb(118, 124, 130));
  }

  [part="close"] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    width: 1.5rem;
    height: 1.5rem;
    font-size: 1.125rem;
    line-height: 1;
    color: var(--gk-color-text-muted, rgb(118, 124, 130));
    background: transparent;
    border: 0;
    border-radius: var(--gk-radius-sm, 0.375rem);
    cursor: pointer;
    transition: color 150ms ease, background-color 150ms ease;
  }

  [part="close"]:hover {
    color: var(--gk-color-text, rgb(31, 34, 37));
    background: color-mix(in srgb, currentColor 10%, transparent);
  }

  [part="close"]:focus-visible {
    outline: 2px solid var(--gk-color-focus-ring, rgb(242, 206, 94));
    outline-offset: 1px;
  }

  @keyframes gk-notification-in {
    from {
      opacity: 0;
      transform: translateX(var(--gk-notification-shift, 24px));
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  @keyframes gk-notification-out {
    from {
      opacity: 1;
      transform: none;
    }
    to {
      opacity: 0;
      transform: translateX(var(--gk-notification-shift, 24px));
    }
  }

  @media (prefers-reduced-motion: reduce) {
    :host,
    :host([leaving]) {
      animation: none;
    }
    [part="close"] {
      transition: none;
    }
  }
`;
