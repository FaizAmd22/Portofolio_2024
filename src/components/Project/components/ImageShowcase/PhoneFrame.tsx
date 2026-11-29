import { Box } from "@mui/material";
import { HiOutlineZoomIn } from "react-icons/hi";
import ScreenStack from "./ScreenStack";
import type { DeviceFrameProps } from "./types";

export const PhoneFrame = ({
  images,
  active,
  alt,
  onOpenLightbox,
}: DeviceFrameProps) => {
  return (
    <Box sx={{ width: { xs: "190px", sm: "210px", md: "240px" } }}>
      <Box
        sx={{
          p: "10px",
          borderRadius: "34px",
          backgroundColor: "var(--black-primary)",
          boxShadow: "0 25px 60px rgba(0,0,0,0.22)",
        }}
      >
        <Box
          onClick={onOpenLightbox}
          sx={{
            position: "relative",
            width: "100%",
            aspectRatio: "9/19.5",
            borderRadius: "24px",
            overflow: "hidden",
            backgroundColor: "#000",
            cursor: "pointer",
            "&:hover .zoom-hint": { opacity: 1 },
          }}
        >
          <ScreenStack images={images} active={active} alt={alt} />

          <Box
            className="zoom-hint"
            sx={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(0,0,0,0.25)",
              color: "var(--white-primary)",
              fontSize: "26px",
              opacity: 0,
              transition: "opacity 0.25s ease",
              zIndex: 4,
              pointerEvents: "none",
            }}
          >
            <HiOutlineZoomIn />
          </Box>

          <Box
            sx={{
              position: "absolute",
              top: "8px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "46px",
              height: "6px",
              borderRadius: "4px",
              backgroundColor: "rgba(0,0,0,0.6)",
              zIndex: 3,
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: "8px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "60px",
              height: "3px",
              borderRadius: "2px",
              backgroundColor: "rgba(255,255,255,0.6)",
              zIndex: 3,
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default PhoneFrame;
