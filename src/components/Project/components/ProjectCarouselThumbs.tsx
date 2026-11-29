import type { MutableRefObject } from "react";
import { Box } from "@mui/material";
import type { ProjectData } from "../types";

interface Props {
  projects: ProjectData[];
  thumbRefs: MutableRefObject<(HTMLDivElement | null)[]>;
  thumbLineRefs: MutableRefObject<(HTMLDivElement | null)[]>;
  onThumbClick: (index: number) => void;
}

export const ProjectCarouselThumbs = ({
  projects,
  thumbRefs,
  thumbLineRefs,
  onThumbClick,
}: Props) => {
  return (
    <Box
      sx={{
        position: "absolute",
        left: { xs: 0, md: "auto" },
        right: { xs: 0, md: "2.5%" },
        bottom: { xs: "4%", md: "auto" },
        top: { xs: "auto", md: "50%" },
        transform: { xs: "none", md: "translateY(-50%)" },
        zIndex: 10,
        display: "flex",
        flexDirection: { xs: "row", md: "column" },
        gap: { xs: "8px", md: "10px" },
        overflowX: { xs: "auto", md: "visible" },
        px: { xs: "5%", md: 0 },
        scrollSnapType: { xs: "x mandatory", md: "none" },
        "&::-webkit-scrollbar": { display: "none" },
        scrollbarWidth: "none",
      }}
    >
      {projects.map((p, i) => (
        <Box
          key={`thumb-${p.id}`}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            cursor: "pointer",
          }}
          onClick={() => onThumbClick(i)}
        >
          <Box
            ref={(el) => {
              thumbLineRefs.current[i] = el as HTMLDivElement | null;
            }}
            sx={{
              width: "20px",
              height: "1px",
              backgroundColor: "var(--black-primary)",
              mr: "8px",
              flexShrink: 0,
            }}
          />
          <Box
            ref={(el) => {
              thumbRefs.current[i] = el as HTMLDivElement | null;
            }}
            sx={{
              width: { xs: "68px", md: "90px" },
              height: { xs: "48px", md: "64px" },
              borderRadius: "2px",
              overflow: "hidden",
              boxShadow: "0 2px 10px rgba(0,0,0,0.8)",
              transition: "transform 0.2s ease",
              "&:hover": { transform: "scale(1.05)" },
            }}
          >
            {p.thumbnail ? (
              <Box
                component="img"
                src={p.thumbnail}
                alt={p.name}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            ) : (
              <Box sx={{ width: "100%", height: "100%", background: p.bg }} />
            )}
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default ProjectCarouselThumbs;
