import {
  SiApachecordova,
  SiFlutter,
  SiLeaflet,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRedux,
  SiTypescript,
} from "react-icons/si";
import { GrConnectivity } from "react-icons/gr";
import { AiFillInstagram } from "react-icons/ai";
import { FaLinkedin, FaGithub } from "react-icons/fa";

// ============================================
// Layout Constants
// ============================================

export const CARD_TOP = "52%";
export const CARD_LEFT = "5%";
export const CARD_RIGHT = "5%";
export const PHOTO_WIDTH = "32%";

// ============================================
// ScrollTrigger Timeline (500vh wrapper height)
// Sequential: Foto -> Left Card -> Right Card -> Fade out
// ============================================

export const SCROLL_TIMELINE = {
  // Foto muncul lebih dulu
  photoIn: { start: "top top", end: "3% top" },
  // Left card: fade in + hold + fade out dalam 20% - 40%
  leftCard: { start: "20% top", end: "40% top" },
  // Right card: tampil setelah left card selesai (40% - 50%)
  rightCardIn: { start: "40% top", end: "50% top" },
  // Fade out seluruh sticky wrapper sebelum pindah section
  stickyFadeOut: { start: "70% top", end: "bottom top" },
} as const;

// ============================================
// Content Data
// ============================================

export const SOCIALS = [
  { icon: AiFillInstagram, href: "https://www.instagram.com/fzhal_a2/" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/faizhal-ahmad/" },
  { icon: FaGithub, href: "https://github.com/FaizAmd22" },
] as const;

export const STACK = [
  { name: "React.js", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Flutter", icon: SiFlutter },
  { name: "Cordova", icon: SiApachecordova },
  { name: "Leaflet.js", icon: SiLeaflet },
  { name: "WebSocket", icon: GrConnectivity },
  { name: "Redux", icon: SiRedux },
  { name: "Node.js", icon: SiNodedotjs },
] as const;

// ============================================
// Shared Styles
// ============================================

export const CARD_SX = {
  backgroundColor: "var(--white-primary)",
  borderRadius: "16px",
  padding: { xs: "20px 22px", sm: "26px 28px", md: "28px 32px" },
  width: { xs: "min(86vw, 320px)", sm: "275px", md: "295px" },
} as const;

// ============================================
// Reusable SX Objects (DRY)
// ============================================

export const LABEL_SX = {
  fontSize: "10px",
  letterSpacing: "0.45em",
  color: "var(--black-primary)",
  opacity: 0.45,
  textTransform: "uppercase" as const,
  fontFamily: "Georgia,serif",
} as const;

export const SOCIAL_LINK_SX = {
  width: "36px",
  height: "36px",
  display: "flex" as const,
  alignItems: "center" as const,
  justifyContent: "center" as const,
  borderRadius: "50%",
  border: "1px solid rgba(34,40,49,0.25)",
  color: "var(--black-primary)",
  fontSize: "17px",
  transition: "all 0.25s ease",
  "&:hover": {
    backgroundColor: "var(--black-primary)",
    color: "var(--white-primary)",
    borderColor: "var(--black-primary)",
  },
} as const;

export const STACK_ITEM_SX = {
  display: "inline-flex" as const,
  alignItems: "center" as const,
  gap: "10px",
  fontSize: "11px",
  padding: "5px 12px",
  border: "1px solid rgba(34,40,49,0.22)",
  borderRadius: "20px",
  color: "var(--black-primary)",
  letterSpacing: "0.04em",
  fontFamily: "Georgia,serif",
  transition: "all 0.2s ease",
  "& svg": { fontSize: "12px", flexShrink: 0 },
  "&:hover": {
    backgroundColor: "var(--black-primary)",
    color: "var(--white-primary)",
    borderColor: "var(--black-primary)",
  },
} as const;

export const CV_BUTTON_SX = {
  padding: "10px 20px",
  backgroundColor: "var(--black-primary)",
  color: "var(--white-primary)",
  borderRadius: "30px",
  fontSize: "11px",
  letterSpacing: "0.18em",
  textTransform: "uppercase" as const,
  textAlign: "center" as const,
  cursor: "pointer",
  fontFamily: "Georgia,serif",
  transition: "background-color 0.25s ease",
  "&:hover": { backgroundColor: "#3a4451" },
} as const;