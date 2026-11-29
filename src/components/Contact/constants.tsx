import { FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { MdEmail } from "react-icons/md";
import type { ContactItem, Point } from "./types";

export const CONTACTS: ContactItem[] = [
  {
    icon: <FaWhatsapp />,
    href: "https://wa.me/6282228152950",
    label: "WhatsApp",
  },
  {
    icon: <AiFillInstagram />,
    href: "https://www.instagram.com/fzhal_a2/",
    label: "Instagram",
  },
  {
    icon: <FaLinkedin />,
    href: "https://www.linkedin.com/in/faizhal-ahmad/",
    label: "LinkedIn",
  },
  {
    icon: <FaGithub />,
    href: "https://github.com/FaizAmd22",
    label: "GitHub",
  },
  {
    icon: <MdEmail />,
    href: "mailto:faizhalahmad8@gmail.com",
    label: "Email",
  },
];

export const SVG_W = 560;
export const SVG_H = 360;

export const LEFT_EYE: Point = { x: 165, y: 258 };
export const RIGHT_EYE: Point = { x: 395, y: 258 };

export const MAX_PUPIL_TRAVEL = 15;
export const HL_OFFSET = { dx: 13, dy: -15 };
