import { forwardRef } from "react";
import { Box, Typography, Stack, Link } from "@mui/material";
import { CARD_SX, SOCIALS, LABEL_SX, SOCIAL_LINK_SX } from "../constants";

export const AboutLeftCard = forwardRef<HTMLDivElement>((_, ref) => (
  <Box ref={ref} sx={CARD_SX}>
    <Typography sx={{ ...LABEL_SX, mb: "14px" }}>About</Typography>

    <Typography
      sx={{
        fontSize: { xs: "15px", sm: "16px", md: "17px" },
        fontWeight: 500,
        lineHeight: 1.4,
        color: "var(--black-primary)",
        fontFamily: "Georgia,serif",
        mb: "14px",
      }}
    >
      I help teams turn ideas into apps that ship — and that people actually want to use.
    </Typography>

    <Typography
      sx={{
        fontSize: { xs: "12.5px", sm: "13px", md: "13px" },
        lineHeight: { xs: 1.75, md: 1.85 },
        color: "var(--black-primary)",
        opacity: 0.85,
        fontFamily: "Georgia,serif",
        mb: "24px",
      }}
    >
      I like taking on the tricky parts — real-time data, cross-platform, the details that make an
      interface feel right — so the rest of the team doesn't have to.
    </Typography>

    <Stack direction="row" spacing={1}>
      {SOCIALS.map(({ icon: Icon, href }, index) => (
        <Link
          key={index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          sx={SOCIAL_LINK_SX}
        >
          <Icon size={20} />
        </Link>
      ))}
    </Stack>
  </Box>
));

AboutLeftCard.displayName = "AboutLeftCard";