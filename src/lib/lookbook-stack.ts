export interface TossEvaluationInput {
  offsetX: number;
  offsetY: number;
  velocityX: number;
  velocityY: number;
}

export interface TossVector {
  x: number;
  y: number;
  rotate: number;
}

export interface StackLayerTransform {
  depth: 0 | 1 | 2;
  scale: number;
  x: number;
  y: number;
  rotate: number;
  opacity: number;
  zIndex: number;
}

const DISTANCE_THRESHOLD = 90;
const VELOCITY_THRESHOLD = 420;

/** Wraps an arbitrary monotonic stack cursor into a valid 0..(total-1) index. */
export function wrapStackIndex(cursor: number, total: number): number {
  if (total <= 0) return 0;
  return ((cursor % total) + total) % total;
}

/** Determines whether a thumb drag should flick the active card off the stack. */
export function shouldTossCard({
  offsetX,
  offsetY,
  velocityX,
  velocityY,
}: TossEvaluationInput): boolean {
  const distance = Math.hypot(offsetX, offsetY);
  const speed = Math.hypot(velocityX, velocityY);
  return distance >= DISTANCE_THRESHOLD || speed >= VELOCITY_THRESHOLD;
}

/** Computes a spring-physics exit vector driven by drag offset, velocity, and angular tilt. */
export function computeTossVector({
  offsetX,
  offsetY,
  velocityX,
  velocityY,
}: TossEvaluationInput): TossVector {
  const normX = Math.abs(offsetX) > 6 ? offsetX : velocityX;
  const normY = Math.abs(offsetY) > 6 ? offsetY : velocityY;
  const mag = Math.hypot(normX, normY) || 1;
  const dirX = normX / mag;
  const dirY = normY / mag;

  const speedBonus = Math.min(260, Math.hypot(velocityX, velocityY) * 0.22);
  const travel = 440 + speedBonus;

  const x = Math.round(dirX * travel) || -460;
  const y = Math.round(dirY * (travel * 0.65));
  const rawRotate = offsetX * 0.085 + velocityX * 0.025;
  const rotate = Math.max(-28, Math.min(28, Math.round(rawRotate * 10) / 10)) || (dirX >= 0 ? 16 : -16);

  return { x, y, rotate };
}

/** Depth presets for the 3 stacked lookbook cards (0 = active front, 1 = middle, 2 = back). */
export function getStackLayerTransform(depth: 0 | 1 | 2): StackLayerTransform {
  if (depth === 0) {
    return { depth: 0, scale: 1, x: 0, y: 0, rotate: 0, opacity: 1, zIndex: 3 };
  }
  if (depth === 1) {
    return { depth: 1, scale: 0.94, x: 11, y: -12, rotate: 2.8, opacity: 0.86, zIndex: 2 };
  }
  return { depth: 2, scale: 0.88, x: 21, y: -23, rotate: 5.4, opacity: 0.56, zIndex: 1 };
}
