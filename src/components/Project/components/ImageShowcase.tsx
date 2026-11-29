import { useState } from "react";
import { Box, Typography } from "@mui/material";
import type {
  DeviceType,
  ProjectImage,
  ImageShowcaseProps,
} from "./ImageShowcase/types";
import PhoneFrame from "./ImageShowcase/PhoneFrame";
import WebsiteFrame from "./ImageShowcase/WebsiteFrame";
import Lightbox from "./ImageShowcase/Lightbox";

// Re-export types for backward compatibility
export type { DeviceType, ProjectImage, ImageShowcaseProps };

const ImageShowcase = ({ images, alt = "" }: ImageShowcaseProps) => {
  const N = images.length;
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (N === 0) return null;

  const shadeOf = (idx: number) => {
    const dist = Math.abs(idx - active);
    return Math.min(18 + dist * 14, 80);
  };

  const heightOf = (idx: number) => {
    const dist = Math.abs(idx - active);
    return Math.max(42 - dist * 6, 24);
  };

  const order = [...images].map((_, i) => i).reverse();

  const activeDevice: DeviceType = images[active]?.device ?? "website";
  const isMobile = activeDevice === "mobile";

  const subset = images
    .map((img, i) => ({ ...img, originalIndex: i }))
    .filter((img) => (img.device ?? "website") === activeDevice);

  const localActive = Math.max(
    subset.findIndex((img) => img.originalIndex === active),
    0
  );
  const subsetSrcs = subset.map((img) => img.src);

  return (
    <>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Top number tabs */}
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            position: "relative",
            zIndex: 2,
          }}
        >
          {order.map((idx, pos) => {
            const lightness = shadeOf(idx);
            return (
              <Box
                key={idx}
                onMouseEnter={() => setActive(idx)}
                sx={{
                  width: { xs: "34px", md: "44px" },
                  height: `${heightOf(idx)}px`,
                  ml: pos === 0 ? 0 : "-10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "6px 6px 0 0",
                  backgroundColor: `hsl(0,0%,${lightness}%)`,
                  color:
                    lightness > 55
                      ? "rgba(44,39,39,0.55)"
                      : "rgba(246,244,244,0.9)",
                  cursor: "pointer",
                  userSelect: "none",
                  transition:
                    "height 0.25s ease, background-color 0.25s ease, color 0.25s ease",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontFamily: "Georgia, serif",
                    letterSpacing: "0.05em",
                    lineHeight: 1,
                  }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </Typography>
              </Box>
            );
          })}
        </Box>

        {/* Device frame preview */}
        {isMobile ? (
          <PhoneFrame
            images={subsetSrcs}
            active={localActive}
            alt={alt}
            onOpenLightbox={() => setLightboxOpen(true)}
          />
        ) : (
          <WebsiteFrame
            images={subsetSrcs}
            active={localActive}
            alt={alt}
            onOpenLightbox={() => setLightboxOpen(true)}
          />
        )}
      </Box>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <Lightbox
          images={images.map((img) => img.src)}
          initialIndex={active}
          alt={alt}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
};

export default ImageShowcase;
