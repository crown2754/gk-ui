import { css } from "lit";

/**
 * Shared by `gk-menu-item`, `gk-submenu` and `gk-menu-group`: colour / height
 * variables that react to the `mode`, `size` and `level` attributes the parent
 * `gk-menu` writes onto its descendants.
 *
 * Inline menus sit on the (possibly dark) page chrome, so they use the chrome
 * tokens. Popup panels of a horizontal menu are elevated surfaces and use the
 * surface tokens instead.
 */
export const menuVarsStyles = css`
  :host {
    --_fg: var(--gk-color-text, rgb(31, 34, 37));
    --_fg-muted: var(--gk-color-text-muted, rgb(118, 124, 130));
    --_h: 40px;
    display: block;
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    font-size: 14px;
    color: var(--_fg);
  }

  :host([hidden]) {
    display: none;
  }

  :host([size="sm"]) {
    --_h: 32px;
    font-size: 13px;
  }

  :host([mode="horizontal"]:not([level="0"])) {
    --_fg: var(--gk-color-on-surface, rgb(31, 34, 37));
    --_fg-muted: var(--gk-color-on-surface-muted, rgb(118, 124, 130));
    --_h: 36px;
  }

  :host([size="sm"][mode="horizontal"]:not([level="0"])) {
    --_h: 30px;
  }
`;

/** The clickable row shared by `gk-menu-item` and the `gk-submenu` trigger. */
export const menuControlStyles = css`
  .control {
    position: relative;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-height: var(--_h);
    margin: 0;
    padding: 0 12px 0 calc(12px + var(--_level, 0) * 16px);
    border: 0;
    border-radius: var(--gk-radius-sm, 0.375rem);
    background: transparent;
    color: var(--_fg);
    font: inherit;
    line-height: 1.3;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
    user-select: none;
    outline: none;
    transition:
      background-color 150ms ease,
      box-shadow 150ms ease;
  }

  .control:hover:not([disabled]):not([aria-disabled="true"]) {
    background: color-mix(in srgb, var(--_fg) 8%, transparent);
  }

  .control:focus-visible {
    outline: 2px solid var(--gk-color-focus-ring, rgb(242, 206, 94));
    outline-offset: -2px;
  }

  .control[disabled],
  .control[aria-disabled="true"] {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .icon {
    display: none;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    color: var(--_fg-muted);
  }

  .icon.has-icon {
    display: inline-flex;
  }

  .icon ::slotted(svg) {
    width: 18px;
    height: 18px;
  }

  .label {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Active item. */
  :host([active]) .control {
    background: color-mix(in srgb, var(--gk-color-brand, rgb(242, 206, 94)) 22%, transparent);
    box-shadow: inset 3px 0 0 var(--gk-color-brand-pressed, rgb(201, 168, 58));
  }

  /* A collapsed submenu that contains the active item. */
  :host([active-path]:not([open])) .control {
    background: color-mix(in srgb, var(--gk-color-brand, rgb(242, 206, 94)) 10%, transparent);
    font-weight: 600;
  }

  /* Horizontal top level: underline indicator instead of a side bar. */
  :host([mode="horizontal"][level="0"]) .control {
    width: auto;
    padding: 0 16px;
    white-space: nowrap;
  }

  :host([mode="horizontal"][level="0"][active]) .control,
  :host([mode="horizontal"][level="0"][active-path]) .control {
    background: transparent;
    box-shadow: inset 0 -2px 0 var(--gk-color-brand-pressed, rgb(201, 168, 58));
    font-weight: 600;
  }

  /* Horizontal popup: plain rows, tinted when active. */
  :host([mode="horizontal"]:not([level="0"])) .control {
    padding: 0 12px;
  }

  :host([mode="horizontal"]:not([level="0"])[active]) .control {
    box-shadow: none;
  }

  :host([mode="horizontal"]:not([level="0"])[active-path]) .control {
    box-shadow: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .control {
      transition: none;
    }
  }
`;
