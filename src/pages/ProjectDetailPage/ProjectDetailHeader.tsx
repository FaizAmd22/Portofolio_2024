import { Box, Typography } from "@mui/material";
import type { ProjectData } from "../../components/Project/types";

interface Props {
  project: ProjectData;
}

export const ProjectDetailHeader = ({ project }: Props) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { xs: "flex-start", md: "flex-end" },
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: { xs: 2, md: 3 },
        mb: 4,
      }}
    >
      <Typography
        sx={{
          fontSize: { xs: "13vw", sm: "9vw", md: "7vw", lg: "6vw" },
          fontWeight: 300,
          letterSpacing: "0.02em",
          color: "var(--black-primary)",
          fontFamily:
            '"Cormorant Garamond", "Playfair Display", Georgia, serif',
          lineHeight: 1,
        }}
      >
        {project.name}
      </Typography>

      <Box sx={{ textAlign: { xs: "left", md: "right" }, pb: "6px" }}>
        <Typography
          sx={{
            fontSize: "11px",
            color: "var(--black-primary)",
            opacity: 0.45,
            fontFamily: "Georgia,serif",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            mb: "4px",
          }}
        >
          {project.year}
        </Typography>
        <Typography
          sx={{
            fontSize: "10px",
            letterSpacing: "0.3em",
            color: "var(--black-primary)",
            opacity: 0.55,
            fontFamily: "Georgia,serif",
            textTransform: "uppercase",
          }}
        >
          {project.category}
        </Typography>
      </Box>
    </Box>
  );
};

export default ProjectDetailHeader;
