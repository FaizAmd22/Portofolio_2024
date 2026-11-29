import { PROJECTS } from "../../components/Project/constant";

export const AUTO_SCROLL_SPEED = 26;
export const RESUME_IDLE_MS = 900;
export const INITIAL_ROWS = 8;
export const APPEND_ROWS_BATCH = 4;
export const APPEND_THRESHOLD_PX = 1800;
export const MOBILE_BREAKPOINT = 700;
export const ROW_GAP = 9;
export const ZONE_WIDTH = 44;
export const PAIR_ROW_CHANCE = 0.32;
export const WIDE_ROW_CHANCE = 0.16;

export const MOBILE_WIDTH_RANGE: [number, number] = [0.45, 0.65];

export const MANUAL_KEYS = [
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  " ",
  "Home",
  "End",
];

export const ORDERED_PROJECTS = [...PROJECTS].sort((a, b) => a.id - b.id);
