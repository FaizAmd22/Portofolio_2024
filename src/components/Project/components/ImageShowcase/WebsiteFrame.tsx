import { Box } from "@mui/material";
import { HiOutlineZoomIn } from "react-icons/hi";
import ScreenStack from "./ScreenStack";
import type { DeviceFrameProps } from "./types";

export const WebsiteFrame = ({
  images,
  active,
  alt,
  onOpenLightbox,
}: DeviceFrameProps) => {
  return (
    <Box
      sx={{
        width: { xs: "100%", sm: "85%", md: "680px" },
        position: "relative",
      }}
    >
      <Box
        sx={{
          p: { xs: "8px", md: "12px" },
          borderRadius: "10px 10px 4px 4px",
          backgroundColor: "var(--black-primary)",
          boxShadow: "0 25px 60px rgba(0,0,0,0.22)",
        }}
      >
        <Box
          onClick={onOpenLightbox}
          sx={{
            position: "relative",
            width: "100%",
            aspectRatio: "16/8",
            borderRadius: "3px",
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
              fontSize: "30px",
              opacity: 0,
              transition: "opacity 0.25s ease",
              zIndex: 4,
              pointerEvents: "none",
            }}
          >
            <HiOutlineZoomIn />
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          width: "94%",
          height: "6px",
          mx: "auto",
          backgroundColor: "#1a1717",
          borderRadius: "0 0 2px 2px",
        }}
      />

      <Box
        sx={{
          width: "108%",
          ml: "-4%",
          height: "12px",
          background: "linear-gradient(to bottom, #3a3535, #221f1f)",
          borderRadius: "0 0 8px 8px",
          clipPath: "polygon(4% 0%, 96% 0%, 100% 100%, 0% 100%)",
          boxShadow: "0 6px 14px rgba(0,0,0,0.2)",
        }}
      />
    </Box>
  );
};

export default WebsiteFrame;
