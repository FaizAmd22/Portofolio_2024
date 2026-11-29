import type { RefObject } from "react";
import { Box, Typography } from "@mui/material";
import { HiOutlineArrowNarrowLeft } from "react-icons/hi";
import type { ProjectData } from "../../components/Project/types";

interface Props {
  project: ProjectData;
  naturalImgRef: RefObject<HTMLDivElement | null>;
  backBtnRef: RefObject<HTMLDivElement | null>;
  onBack: () => void;
}

export const ProjectDetailHero = ({
  project,
  naturalImgRef,
  backBtnRef,
  onBack,
}: Props) => {
  return (
    <Box
      sx={{
        height: "100vh",
        position: "relative",
        flexShrink: 0,
        overflow: "hidden",
      }}
    >
      <Box
        ref={naturalImgRef}
        sx={{ width: "100%", height: "90%", opacity: 0 }}
      >
        {project.thumbnail ? (
          <Box
            component="img"
            src={project.thumbnail}
            alt={project.name}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        ) : (
          <Box
            sx={{ width: "100%", height: "100%", background: project.bg }}
          />
        )}
      </Box>

      {/* Bottom fade overlay */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "10vh",
          background: "var(--white-primary)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Back button */}
      <Box
        ref={backBtnRef}
        sx={{
          position: "absolute",
          bottom: { xs: "2rem", md: "2rem" },
          left: { xs: "1.5rem", md: "120px" },
          zIndex: 2,
          cursor: "pointer",
        }}
        onClick={onBack}
      >
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <HiOutlineArrowNarrowLeft />
          <Typography
            sx={{
              fontSize: "17px",
              fontFamily: "Georgia, serif",
              textDecoration: "underline",
              fontStyle: "italic",
              letterSpacing: "0.1em",
              userSelect: "none",
              opacity: 0.9,
              transition: "opacity 0.2s",
              "&:hover": { opacity: 1 },
            }}
          >
            Back to project
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default ProjectDetailHero;
