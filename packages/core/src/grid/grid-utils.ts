/** Number of columns in the grid. */
export const GK_GRID_COLUMNS = 24;

/** Coerce a number / numeric string; returns undefined for null, "" and NaN. */
export function toGridNumber(value: unknown): number | undefined {
  if (typeof value === "number") return Number.isFinite(value) ? value : undefined;
  if (typeof value === "string" && value.trim() !== "") {
    const n = Number(value);
    return Number.isFinite(n) ? n : undefined;
  }
  return undefined;
}

/** Clamp a span / offset to the 0-24 range. */
export function clampGridSpan(value: number): number {
  return Math.min(GK_GRID_COLUMNS, Math.max(0, value));
}

/** Width of a column of `span` as a percentage of the row (e.g. 6 -> 25). */
export function spanToPercent(span: number): number {
  return (clampGridSpan(span) / GK_GRID_COLUMNS) * 100;
}
