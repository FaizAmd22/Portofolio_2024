export type DeviceType = "mobile" | "website";

export interface ProjectImage {
  src: string;
  device?: DeviceType;
}

export interface ImageShowcaseProps {
  images: ProjectImage[];
  alt?: string;
}

export interface ScreenStackProps {
  images: string[];
  active: number;
  alt: string;
}

export interface LightboxProps {
  images: string[];
  initialIndex: number;
  alt: string;
  onClose: () => void;
}

export interface DeviceFrameProps {
  images: string[];
  active: number;
  alt: string;
  onOpenLightbox: () => void;
}
