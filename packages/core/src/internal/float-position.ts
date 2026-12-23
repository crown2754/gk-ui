export type FloatPlacement = "top" | "bottom" | "left" | "right";

type RectLike = Pick<
  DOMRect,
  "top" | "left" | "right" | "bottom" | "width" | "height"
>;

export type TooltipPositionInput = {
  placement: FloatPlacement;
  trigger: RectLike;
  width: number;
  height: number;
  viewportWidth: number;
  viewportHeight: number;
  offset: number;
};

export type TooltipPosition = {
  top: number;
  left: number;
  /** Placement actually used after auto-flipping. */
  placement: FloatPlacement;
  /** Arrow centre along the horizontal axis, relative to the bubble. */
  arrowX: number;
  /** Arrow centre along the vertical axis, relative to the bubble. */
  arrowY: number;
};

const VIEWPORT_MARGIN = 4;
const ARROW_INSET = 10;

const OPPOSITE: Record<FloatPlacement, FloatPlacement> = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

/**
 * Computes the fixed position of a floating panel for one of four placements.
 * Flips to the opposite side when the requested side would overflow the
 * viewport (and the opposite side fits better), then clamps into the viewport.
 * When the environment has no layout (zero rects / zero viewport) the flip and
 * clamp steps are skipped.
 */
export function computeTooltipPosition(
  input: TooltipPositionInput,
): TooltipPosition {
  const { trigger, width, height, viewportWidth, viewportHeight, offset } =
    input;
  const hasViewport = viewportWidth > 0 && viewportHeight > 0;
  const hasLayout = trigger.width > 0 || trigger.height > 0;

  let placement = input.placement;
  if (hasViewport && hasLayout) {
    const space: Record<FloatPlacement, number> = {
      top: trigger.top - offset,
      bottom: viewportHeight - trigger.bottom - offset,
      left: trigger.left - offset,
      right: viewportWidth - trigger.right - offset,
    };
    const needed = (p: FloatPlacement) =>
      (p === "top" || p === "bottom" ? height : width) + VIEWPORT_MARGIN;
    const fits = (p: FloatPlacement) => space[p] >= needed(p);
    if (!fits(placement)) {
      const opposite = OPPOSITE[placement];
      if (fits(opposite) || space[opposite] > space[placement]) {
        placement = opposite;
      }
    }
  }

  const centerX = trigger.left + trigger.width / 2;
  const centerY = trigger.top + trigger.height / 2;
  let top: number;
  let left: number;
  switch (placement) {
    case "top":
      top = trigger.top - offset - height;
      left = centerX - width / 2;
      break;
    case "bottom":
      top = trigger.bottom + offset;
      left = centerX - width / 2;
      break;
    case "left":
      top = centerY - height / 2;
      left = trigger.left - offset - width;
      break;
    default:
      top = centerY - height / 2;
      left = trigger.right + offset;
      break;
  }

  if (hasViewport) {
    left = clamp(left, VIEWPORT_MARGIN, viewportWidth - width - VIEWPORT_MARGIN);
    top = clamp(top, VIEWPORT_MARGIN, viewportHeight - height - VIEWPORT_MARGIN);
  }

  return {
    top,
    left,
    placement,
    arrowX: clamp(centerX - left, ARROW_INSET, width - ARROW_INSET),
    arrowY: clamp(centerY - top, ARROW_INSET, height - ARROW_INSET),
  };
}
