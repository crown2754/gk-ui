import { css } from "lit";
import { menuControlStyles, menuVarsStyles } from "./gk-menu.shared.styles.js";

export const menuItemStyles = [
  menuVarsStyles,
  menuControlStyles,
  css`
    :host([mode="horizontal"]:not([level="0"])) .label {
      overflow: visible;
    }
  `,
];
