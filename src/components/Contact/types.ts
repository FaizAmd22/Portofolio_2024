import type { ReactNode } from "react";

export interface ContactItem {
  icon: ReactNode;
  href: string;
  label: string;
}

export interface Point {
  x: number;
  y: number;
}
