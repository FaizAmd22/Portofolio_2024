import { useRef } from "react";
import { Box } from "@mui/material";
import { CARD_TOP, CARD_LEFT, CARD_RIGHT } from "./constants";
import { useAboutAnimations } from "./hooks/useAboutAnimations";
import { AboutPhoto } from "./components/AboutPhoto";
import { AboutLeftCard } from "./components/AboutLeftCard";
import { AboutRightCard } from "./components/AboutRightCard";

const About = () => {
  // Refs untuk animasi GSAP
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);

  // Custom hook: setup semua animasi ScrollTrigger
  useAboutAnimations({
    wrapperRef,
    stickyRef,
    photoRef,
    leftCardRef,
    rightCardRef,
  });

  return (
    <Box ref={wrapperRef} sx={{ height: "500vh", position: "relative" }}>
      <Box
        ref={stickyRef}
        sx={{
          position: "sticky",
          top: 0,
          height: "100vh",
          backgroundColor: "var(--black-primary)",
          overflow: "hidden",
          zIndex: 10,
        }}
      >
        {/* Photo */}
        <AboutPhoto ref={photoRef} />

        {/* Left Card - About */}
        <Box
          sx={{
            position: "absolute",
            top: { xs: "40%", sm: CARD_TOP },
            left: { xs: "50%", sm: CARD_LEFT },
            transform: { xs: "translate(-50%, -50%)", sm: "translateY(-50%)" },
            zIndex: 2,
          }}
        >
          <AboutLeftCard ref={leftCardRef} />
        </Box>

        {/* Right Card - Stack */}
        <Box
          sx={{
            position: "absolute",
            top: { xs: "35%", sm: CARD_TOP },
            left: { xs: "50%", sm: "auto" },
            right: { xs: "auto", sm: CARD_RIGHT },
            transform: { xs: "translate(-50%, -50%)", sm: "translateY(-50%)" },
            zIndex: 2,
          }}
        >
          <AboutRightCard ref={rightCardRef} />
        </Box>
      </Box>
    </Box>
  );
};

export default About;