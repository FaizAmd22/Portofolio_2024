export const NAVBAR_THRESHOLD = 0.75;
export const SNAP_POINTS_VH = [
  0, 300, 430, 580, 650, 720, 790, 860, 930, 1100, 1250,
] as const;
export const SNAP_DURATION_MS = 750;
export const HOME_LOADED_KEY = "home-loaded";

export const clamp = (min: number, val: number, max: number): number =>
  Math.max(min, Math.min(max, val));
