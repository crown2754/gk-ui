import { css } from "lit";

export const calendarStyles = css`
  :host {
    display: inline-block;
    vertical-align: top;
    box-sizing: border-box;
    width: 18rem;
    max-width: 100%;
    color: var(--gk-color-on-surface, rgb(31, 34, 37));
    font-family: var(--gk-font-family-sans, "Source Sans 3", "Segoe UI", sans-serif);
    font-size: 14px;
  }

  [part="base"] {
    box-sizing: border-box;
    padding: 12px;
    background: var(--gk-color-surface, #fff);
    color: inherit;
    border: 1px solid var(--gk-color-border, rgb(224, 224, 230));
    border-radius: var(--gk-radius-md, 0.5rem);
    color-scheme: light;
  }

  [part="nav"] {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 8px;
  }

  [part="title"] {
    flex: 1;
    text-align: center;
    font-weight: 600;
  }

  [part="prev"],
  [part="next"] {
    margin: 0;
    padding: 4px 8px;
    border: 0;
    background: transparent;
    color: inherit;
    cursor: pointer;
    border-radius: var(--gk-radius-sm, 0.375rem);
    font: inherit;
  }

  [part="prev"]:hover,
  [part="next"]:hover {
    background: color-mix(in srgb, var(--gk-color-brand, rgb(242, 206, 94)) 18%, transparent);
  }

  [part="weekdays"],
  [part="days"] {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 2px;
  }

  [part="weekdays"] span {
    text-align: center;
    font-size: 12px;
    color: var(--gk-color-on-surface-muted, rgb(118, 124, 130));
    padding: 4px 0;
  }

  [part="day"] {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    width: 100%;
    aspect-ratio: 1;
    border: 0;
    border-radius: var(--gk-radius-sm, 0.375rem);
    background: transparent;
    color: inherit;
    cursor: pointer;
    font: inherit;
  }

  [part="day"]:hover:not(:disabled) {
    background: color-mix(in srgb, var(--gk-color-brand, rgb(242, 206, 94)) 18%, transparent);
  }

  [part="day"].is-outside {
    color: var(--gk-color-on-surface-muted, rgb(118, 124, 130));
    opacity: 0.55;
  }

  [part="day"].is-today {
    outline: 1px solid var(--gk-color-brand, rgb(242, 206, 94));
    outline-offset: -1px;
  }

  [part="day"].is-selected {
    background: var(--gk-color-brand, rgb(242, 206, 94));
    color: var(--gk-color-brand-on, rgb(31, 34, 37));
    outline: none;
  }

  :host([disabled]) [part="base"] {
    opacity: 0.55;
  }

  :host([disabled]) [part="day"],
  :host([disabled]) [part="prev"],
  :host([disabled]) [part="next"] {
    cursor: not-allowed;
  }
`;
