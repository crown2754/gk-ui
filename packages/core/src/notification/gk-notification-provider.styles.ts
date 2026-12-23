import { css } from "lit";

export const notificationProviderStyles = css`
  :host {
    display: contents;
  }
`;

/** Injected into <head> once; the containers themselves live on <body>. */
export const notificationContainerCssText = `
.gk-notification-container {
  position: fixed;
  z-index: 4000;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-sizing: border-box;
  max-width: 100vw;
  max-height: 100vh;
  padding: 16px;
  overflow: hidden;
  pointer-events: none;
}
.gk-notification-container--top-right {
  top: 0; right: 0; align-items: flex-end;
  --gk-notification-shift: 24px;
}
.gk-notification-container--top-left {
  top: 0; left: 0; align-items: flex-start;
  --gk-notification-shift: -24px;
}
.gk-notification-container--bottom-right {
  bottom: 0; right: 0; align-items: flex-end;
  flex-direction: column-reverse;
  --gk-notification-shift: 24px;
}
.gk-notification-container--bottom-left {
  bottom: 0; left: 0; align-items: flex-start;
  flex-direction: column-reverse;
  --gk-notification-shift: -24px;
}
`;
