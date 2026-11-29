import type { ProjectData } from "../../components/Project/types";

export interface Slot {
  key: string;
  project: ProjectData;
  top: number;
  left: number;
  width: number;
  height: number;
  initial?: boolean;
}

export interface RowResult {
  slots: Slot[];
  rowHeight: number;
}

export interface TileProps {
  slot: Slot;
  onOpen: (project: ProjectData, el: HTMLElement) => void;
  gate: boolean;
}
