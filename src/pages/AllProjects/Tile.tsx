import { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import type { TileProps } from "./types";

export const Tile = ({ slot, onOpen, gate }: TileProps) => {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (slot.initial && !gate) return;
    const raf = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(raf);
  }, [gate, slot.initial]);

  return (
    <Box
      onClick={(e) => onOpen(slot.project, e.currentTarget)}
      sx={{
        position: "absolute",
        top: `${slot.top}vw`,
        left: `${slot.left}vw`,
        width: `${slot.width}vw`,
        height: `${slot.height}vw`,
        borderRadius: "4px",
        overflow: "hidden",
        cursor: "pointer",
        opacity: entered ? 1 : 0,
        transform: entered ? "translateY(0)" : "translateY(56px)",
        transition:
          "opacity 0.7s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease",
        "&:hover": { boxShadow: "0 8px 40px rgba(0,0,0,0.18)" },
        "&:hover .all-projects-caption": { opacity: 1 },
      }}
    >
      {slot.project.thumbnail ? (
        <Box
          component="img"
          loading="lazy"
          src={slot.project.thumbnail}
          alt={slot.project.name}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      ) : (
        <Box
          sx={{ width: "100%", height: "100%", background: slot.project.bg }}
        />
      )}

      <Box
        className="all-projects-caption"
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "flex-end",
          p: "12px",
          background:
            "linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0) 60%)",
          opacity: 0,
          transition: "opacity 0.25s ease",
        }}
      >
        <Typography
          sx={{
            color: "var(--white-primary)",
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: "18px",
            fontStyle: "italic",
          }}
        >
          {slot.project.name}
        </Typography>
      </Box>
    </Box>
  );
};

export default Tile;
