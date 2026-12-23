import { css } from "lit";

export const popoverStyles = css`
  :host {
    display: inline-block;
    max-width: 100%;
    vertical-align: middle;
  }

  :host([hidden]) {
    display: none;
  }

  [part="trigger"] {
    display: inline-block;
    max-width: 100%;
  }

  /* Slotted panel content is moved into the portaled panel while open. */
  slot[name="content"],
  slot[name="heading"],
  slot[name="footer"] {
    display: none;
  }
`;

export const POPOVER_PANEL_STYLE_ID = "gk-popover-styles";

/** Styles for the panel that is portaled to `document.body`. */
export const popoverPanelCssText = `
.gk-popover-panel {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2100;
  box-sizing: border-box;
  width: max-content;
  min-width: 12rem;
  max-width: min(24rem, calc(100vw - 8px));
  margin: 0;
  padding: 12px 14px;
  background: var(--gk-color-surface, #ffffff);
  color: var(--gk-color-on-surface, rgb(31, 34, 37));
  border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
  border-radius: var(--gk-radius-md, 0.5rem);
  box-shadow: var(--gk-shadow-md, 0 4px 12px rgb(28 25 23 / 0.12));
  font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
  font-size: 14px;
  font-weight: var(--gk-font-weight-regular, 400);
  line-height: 1.5;
  text-align: left;
  white-space: normal;
  overflow-wrap: anywhere;
  pointer-events: auto;
  animation: gk-popover-in 120ms ease-out;
}

.gk-popover-panel[hidden],
.gk-popover-panel [hidden] {
  display: none;
}

.gk-popover-panel__heading {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}

.gk-popover-panel__body {
  font-size: 14px;
}

.gk-popover-panel__footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 12px;
}

.gk-popover-panel__arrow {
  position: absolute;
  box-sizing: border-box;
  width: 8px;
  height: 8px;
  background: var(--gk-color-surface, #ffffff);
  border: 1px solid transparent;
  pointer-events: none;
}

.gk-popover-panel[data-placement="top"] .gk-popover-panel__arrow {
  bottom: -5px;
  border-bottom-color: var(--gk-color-border, rgb(224, 224, 230));
  border-right-color: var(--gk-color-border, rgb(224, 224, 230));
  transform: translateX(-50%) rotate(45deg);
}

.gk-popover-panel[data-placement="bottom"] .gk-popover-panel__arrow {
  top: -5px;
  border-top-color: var(--gk-color-border, rgb(224, 224, 230));
  border-left-color: var(--gk-color-border, rgb(224, 224, 230));
  transform: translateX(-50%) rotate(45deg);
}

.gk-popover-panel[data-placement="left"] .gk-popover-panel__arrow {
  right: -5px;
  border-top-color: var(--gk-color-border, rgb(224, 224, 230));
  border-right-color: var(--gk-color-border, rgb(224, 224, 230));
  transform: translateY(-50%) rotate(45deg);
}

.gk-popover-panel[data-placement="right"] .gk-popover-panel__arrow {
  left: -5px;
  border-bottom-color: var(--gk-color-border, rgb(224, 224, 230));
  border-left-color: var(--gk-color-border, rgb(224, 224, 230));
  transform: translateY(-50%) rotate(45deg);
}

@keyframes gk-popover-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .gk-popover-panel {
    animation: none;
  }
}
`;
