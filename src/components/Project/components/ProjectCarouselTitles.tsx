import type { MutableRefObject } from "react";
import { Box, Typography } from "@mui/material";
import type { ProjectData } from "../types";

interface Props {
  projects: ProjectData[];
  titleRefs: MutableRefObject<(HTMLDivElement | null)[]>;
}

export const ProjectCarouselTitles = ({ projects, titleRefs }: Props) => {
  return (
    <>
      {projects.map((p, i) => (
        <Box
          key={`title-${p.id}`}
          ref={(el) => {
            titleRefs.current[i] = el as HTMLDivElement | null;
          }}
          sx={{
            position: "absolute",
            top: { xs: "64%", md: "66%" },
            left: { xs: "8%", sm: "10%", md: "11%", lg: "12%" },
            right: { xs: "7%", sm: "10%", md: "auto" },
            maxWidth: { xs: "86vw", md: "none" },
            zIndex: 3,
            userSelect: "none",
            pointerEvents: "none",
            whiteSpace: { xs: "normal", md: "nowrap" },
            wordBreak: "break-word",
            mixBlendMode: "difference",
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "12vw", sm: "11vw", md: "8.5vw", lg: "9vw" },
              fontWeight: 400,
              letterSpacing: "0.02em",
              color: "#FFFFFF",
              fontFamily: '"Jost", sans-serif',
              lineHeight: { xs: 1.05, md: 1 },
            }}
          >
            {p.name}
          </Typography>
        </Box>
      ))}
    </>
  );
};

export default ProjectCarouselTitles;
