import type { Point } from "./types";
import { MAX_PUPIL_TRAVEL } from "./constants";

export function calcPupil(
  eyeCenter: Point,
  mouseX: number,
  mouseY: number
): Point {
  const dx = mouseX - eyeCenter.x;
  const dy = mouseY - eyeCenter.y;
  const dist = Math.sqrt(dx * dx + dy * dy) || 1;
  const factor = Math.min(1, MAX_PUPIL_TRAVEL / dist);
  return {
    x: eyeCenter.x + dx * factor,
    y: eyeCenter.y + dy * factor,
  };
}
