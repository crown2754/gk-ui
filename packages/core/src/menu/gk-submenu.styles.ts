import { css } from "lit";
import { menuControlStyles, menuVarsStyles } from "./gk-menu.shared.styles.js";

export const submenuStyles = [
  menuVarsStyles,
  menuControlStyles,
  css`
    .base {
      position: relative;
    }

    .chevron {
      flex: 0 0 auto;
      width: 16px;
      height: 16px;
      color: var(--_fg-muted);
      transition: transform 200ms ease;
    }

    .control[aria-expanded="true"] .chevron {
      transform: rotate(90deg);
    }

    /* Inline (vertical) expansion, animated like gk-collapse. */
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

    [part="panel"] {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding-top: 2px;
    }

    /* Horizontal: popup panel under the trigger. */
    :host([mode="horizontal"]) .panel {
      display: block;
      position: absolute;
      top: 100%;
      left: 0;
      z-index: 2000;
      min-width: max(100%, 10rem);
      margin-top: 4px;
      opacity: 0;
      transform: translateY(-4px);
      transition:
        opacity 120ms ease,
        transform 120ms ease,
        visibility 0s linear 120ms;
    }

    :host([mode="horizontal"]) .panel.open {
      opacity: 1;
      transform: none;
      transition:
        opacity 120ms ease,
        transform 120ms ease,
        visibility 0s linear 0s;
    }

    :host([mode="horizontal"]) .clip {
      overflow: visible;
    }

    :host([mode="horizontal"]) [part="panel"] {
      box-sizing: border-box;
      width: max-content;
      min-width: 100%;
      padding: 4px;
      background: var(--gk-color-surface, #fff);
      color: var(--gk-color-on-surface, rgb(31, 34, 37));
      border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
      border-radius: var(--gk-radius-md, 0.5rem);
      box-shadow: var(--gk-shadow-md, 0 4px 16px rgba(0, 0, 0, 0.12));
    }

    /* Nested popups fly out to the side. */
    :host([mode="horizontal"]:not([level="0"])) .panel {
      top: -5px;
      left: 100%;
      margin: 0 0 0 4px;
    }

    :host([mode="horizontal"]) .chevron {
      transform: rotate(90deg);
    }

    :host([mode="horizontal"]) .control[aria-expanded="true"] .chevron {
      transform: rotate(-90deg);
    }

    :host([mode="horizontal"]:not([level="0"])) .chevron,
    :host([mode="horizontal"]:not([level="0"])) .control[aria-expanded="true"] .chevron {
      transform: none;
    }

    @media (prefers-reduced-motion: reduce) {
      .chevron,
      .panel,
      .panel.open {
        transition: none;
      }
    }
  `,
];
