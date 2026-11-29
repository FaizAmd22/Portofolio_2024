import type { RefObject } from "react";

export interface NavSection {
  id: number;
  label: string;
  ref: RefObject<HTMLDivElement | null>;
  darkBg?: boolean;
}

export interface PageNavProps {
  sections: NavSection[];
  visibleFromVh?: number;
  hidden?: boolean;
}
