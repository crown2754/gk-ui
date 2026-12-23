import { css } from "lit";
import { menuVarsStyles } from "./gk-menu.shared.styles.js";

export const menuGroupStyles = [
  menuVarsStyles,
  css`
    .heading {
      box-sizing: border-box;
      display: flex;
      align-items: center;
      min-height: 28px;
      padding: 0 12px 0 calc(12px + var(--_level, 0) * 16px);
      color: var(--_fg-muted);
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      user-select: none;
    }

    :host([mode="horizontal"]:not([level="0"])) .heading {
      padding-inline-start: 12px;
    }

    .group {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    /* Horizontal top level: heading and items sit in one row. */
    :host([mode="horizontal"][level="0"]) .group {
      flex-direction: row;
      align-items: center;
      gap: 4px;
    }
  `,
];
