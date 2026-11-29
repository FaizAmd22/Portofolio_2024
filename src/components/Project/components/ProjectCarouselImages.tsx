import type { MutableRefObject } from "react";
import { Box, Typography } from "@mui/material";
import type { ProjectData } from "../types";

interface Props {
  projects: ProjectData[];
  active: number;
  imageRefs: MutableRefObject<(HTMLDivElement | null)[]>;
  onOpenDetail: () => void;
}

export const ProjectCarouselImages = ({
  projects,
  active,
  imageRefs,
  onOpenDetail,
}: Props) => {
  return (
    <>
      {projects.map((p, i) => (
        <Box
          key={`img-${p.id}`}
          ref={(el) => {
            imageRefs.current[i] = el as HTMLDivElement | null;
          }}
          onClick={onOpenDetail}
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: {
              xs: "translate(-50%, -56%)",
              md: "translate(-40%, -50%)",
            },
            width: { xs: "86vw", sm: "58vw", md: "44vw", lg: "42vw" },
            aspectRatio: "6/5",
            borderRadius: "4px",
            overflow: "hidden",
            zIndex: 2,
            cursor: "pointer",
            pointerEvents: i === active ? "auto" : "none",
            transition: "box-shadow 0.3s ease",
            "&:hover": { boxShadow: "0 8px 40px rgba(0,0,0,0.15)" },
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
            <Box
              sx={{
                width: "100%",
                height: "100%",
                background: p.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.15)",
                  fontSize: "10px",
                  letterSpacing: "0.25em",
                  fontFamily: "Georgia,serif",
                  textAlign: "center",
                  px: 2,
                }}
              >
                assets/projects/{p.name.toLowerCase()}.jpg
              </Typography>
            </Box>
          )}
        </Box>
      ))}
    </>
  );
};

export default ProjectCarouselImages;
