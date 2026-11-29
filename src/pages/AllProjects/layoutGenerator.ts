import type { Slot, RowResult } from "./types";
import {
  ORDERED_PROJECTS,
  ZONE_WIDTH,
  PAIR_ROW_CHANCE,
  WIDE_ROW_CHANCE,
  MOBILE_WIDTH_RANGE,
} from "./constants";

export function seededRandom(seed: number): number {
  let t = (seed + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export function makeZoneSlot(
  index: number,
  zoneLeft: number,
  zoneWidth: number,
  top: number,
  wide = false,
  widthRange?: [number, number]
): Slot {
  const project = ORDERED_PROJECTS[index % ORDERED_PROJECTS.length];
  const r1 = seededRandom(index * 97 + 11);
  const r2 = seededRandom(index * 131 + 53);
  const r3 = seededRandom(index * 173 + 29);
  const [minF, maxF] = widthRange ?? (wide ? [0.92, 1.0] : [0.7, 1.0]);
  const width = zoneWidth * (minF + r1 * (maxF - minF));
  const aspect = wide ? 0.38 + r2 * 0.32 : 0.6 + r2 * 0.85;
  const height = width * aspect;
  const left = zoneLeft + (zoneWidth - width) * r3;
  return { key: `${project.id}-${index}`, project, top, left, width, height };
}

export function buildRow(
  rowIndex: number,
  isMobile: boolean,
  top: number,
  nextIndexRef: { current: number }
): RowResult {
  const margin = isMobile ? 4 : 2;

  if (isMobile) {
    const avail = 100 - margin * 2;
    const idx = nextIndexRef.current++;
    const slot = makeZoneSlot(
      idx,
      margin,
      avail,
      top,
      false,
      MOBILE_WIDTH_RANGE
    );
    return { slots: [slot], rowHeight: slot.height };
  }

  const typeRoll = seededRandom(rowIndex * 911 + 3);

  if (typeRoll < PAIR_ROW_CHANCE) {
    const leftZoneLeft = margin;
    const rightZoneLeft = 100 - margin - ZONE_WIDTH;
    const idxA = nextIndexRef.current++;
    const idxB = nextIndexRef.current++;
    const slotA = makeZoneSlot(idxA, leftZoneLeft, ZONE_WIDTH, top);
    const staggered = Math.max(
      top + (seededRandom(idxB * 13 + 5) - 0.5) * 6,
      0
    );
    const slotB = makeZoneSlot(idxB, rightZoneLeft, ZONE_WIDTH, staggered);
    const rowHeight =
      Math.max(slotA.top + slotA.height, slotB.top + slotB.height) - top;
    return { slots: [slotA, slotB], rowHeight };
  }

  if (typeRoll < PAIR_ROW_CHANCE + WIDE_ROW_CHANCE) {
    const avail = 100 - margin * 2;
    const idx = nextIndexRef.current++;
    const slot = makeZoneSlot(idx, margin, avail, top, true);
    return { slots: [slot], rowHeight: slot.height };
  }

  const zoneRoll = seededRandom(rowIndex * 433 + 7);
  const zoneLeft =
    zoneRoll < 0.34
      ? margin
      : zoneRoll < 0.67
      ? (100 - ZONE_WIDTH) / 2
      : 100 - margin - ZONE_WIDTH;
  const idx = nextIndexRef.current++;
  const slot = makeZoneSlot(idx, zoneLeft, ZONE_WIDTH, top);
  return { slots: [slot], rowHeight: slot.height };
}
