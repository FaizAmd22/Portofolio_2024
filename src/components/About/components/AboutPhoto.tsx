import { forwardRef } from "react";
import { Box } from "@mui/material";
import { PHOTO_WIDTH } from "../constants";
import foto from "../../../assets/foto.webp";

export const AboutPhoto = forwardRef<HTMLDivElement>((_, ref) => (
  <Box
    ref={ref}
    sx={{
      position: "absolute",
      bottom: 0,
      left: "50%",
      transform: "translateX(-50%)",
      width: { xs: "75%", sm: "55%", md: PHOTO_WIDTH },
      zIndex: 1,
      pointerEvents: "none",
    }}
  >
    <img
      src={foto}
      alt="Faizhal Ahmad S."
      style={{ width: "100%", height: "auto", display: "block" }}
    />
  </Box>
));

AboutPhoto.displayName = "AboutPhoto";