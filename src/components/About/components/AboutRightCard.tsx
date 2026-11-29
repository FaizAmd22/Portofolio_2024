import { forwardRef } from "react";
import { Box, Typography, Link } from "@mui/material";
import { CARD_SX, STACK, LABEL_SX, STACK_ITEM_SX, CV_BUTTON_SX } from "../constants";

export const AboutRightCard = forwardRef<HTMLDivElement>((_, ref) => (
  <Box ref={ref} sx={CARD_SX}>
    <Typography sx={{ ...LABEL_SX, mb: "16px" }}>My Stack</Typography>

    <Box sx={{ display: "flex", flexWrap: "wrap", gap: "7px", mb: "22px" }}>
      {STACK.map(({ name, icon: Icon }) => (
        <Box key={name} sx={STACK_ITEM_SX}>
          <Icon size={14} />
          <Typography sx={{ fontSize: "10px" }}>{name}</Typography>
        </Box>
      ))}
    </Box>

    <Box sx={{ borderTop: "1px solid rgba(34,40,49,0.12)", mb: "16px" }} />

    <Link
      href="https://drive.google.com/file/d/16hjl7rsiNlJey6m9EXLAwQRbtiGKnbMh/view?usp=sharing"
      target="_blank"
      rel="noopener noreferrer"
      sx={{ textDecoration: "none" }}
    >
      <Box sx={CV_BUTTON_SX}>View my CV</Box>
    </Link>
  </Box>
));

AboutRightCard.displayName = "AboutRightCard";