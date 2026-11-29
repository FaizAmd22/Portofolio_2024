import type { RefObject } from "react";

export interface NavbarProps {
  aboutSectionRef: RefObject<HTMLDivElement | null>;
  projectSectionRef: RefObject<HTMLDivElement | null>;
  contactSectionRef: RefObject<HTMLDivElement | null>;
}
