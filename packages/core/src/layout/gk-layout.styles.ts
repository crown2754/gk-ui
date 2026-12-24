import { css } from "lit";

export const layoutStyles = css`
  :host {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    min-height: 0;
    color: var(--gk-color-on-surface, rgb(31, 34, 37));
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    background: var(--gk-color-surface, #fff);
  }

  :host([has-sider]) {
    flex-direction: row;
  }

  ::slotted(gk-layout) {
    flex: 1;
    min-width: 0;
  }
`;
