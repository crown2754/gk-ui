import { css } from "lit";

export const collapseStyles = css`
  :host {
    display: block;
    --_gk-collapse-header-height: 44px;
    --_gk-collapse-divider: color-mix(
      in srgb,
      var(--gk-color-text, rgb(31, 34, 37)) 12%,
      transparent
    );
  }

  :host([size="sm"]) {
    --_gk-collapse-header-height: 36px;
  }

  :host([size="lg"]) {
    --_gk-collapse-header-height: 52px;
  }

  [part="base"] {
    box-sizing: border-box;
    overflow: hidden;
  }

  [part="base"].bordered {
    border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
    border-radius: var(--gk-radius-md, 0.5rem);
  }

  ::slotted(gk-collapse-item) {
    border-bottom: 1px solid var(--_gk-collapse-divider);
  }

  [part="base"].bordered ::slotted(gk-collapse-item:last-of-type) {
    border-bottom: 0;
  }
`;
