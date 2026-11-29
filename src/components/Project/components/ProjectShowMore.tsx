import type { MouseEvent } from "react";
import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { usePageTransition } from "../../PageTransition";

export const ProjectShowMore = () => {
  const { go } = usePageTransition();

  return (
    <Box
      component={Link}
      to="/projects"
      onClick={(e: MouseEvent) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        go("/projects");
      }}
      sx={{
        width: "100%",
        position: "absolute",
        top: { xs: 120, lg: "auto" },
        bottom: { xs: "auto", lg: 40 },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginLeft: { xs: 0, md: "70px" },
        textDecoration: "none",
      }}
    >
      <Typography
        sx={{
          fontWeight: 500,
          fontSize: "20px",
          fontFamily: "Josh, serif",
          textTransform: "capitalize",
          color: "var(--black-primary)",
          textAlign: "center",
          textDecoration: "underline",
          fontStyle: "italic",
          transition: "opacity 0.2s ease",
          "&:hover": { opacity: 0.65 },
        }}
      >
        Show More Project
      </Typography>
    </Box>
  );
};

export default ProjectShowMore;
