import { ProjectImage } from "./components/ImageShowcase";

export interface linksDetailProps {
  type: "playstore" | "appstore" | "website" | "code";
  url: string;
}

export interface ProjectData {
  id: number;
  slug?: string;
  name: string;
  category: string;
  year: string;
  role: string;
  description: string;
  tech: string[];
  links?: linksDetailProps[] | [];
  images: ProjectImage[];
  features?: string[];
  thumbnail: string;
  bg: string;
}

export interface ProjectProps {
  onDetailToggle?: (open: boolean) => void;
}
