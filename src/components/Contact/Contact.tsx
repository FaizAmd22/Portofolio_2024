import { useRef, useLayoutEffect } from "react";
import { Box, Link } from "@mui/material";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ImageCat from "../../assets/cat.webp";
import { CONTACTS } from "./constants";
import PeekingCat from "./components/PeekingCat";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);
  const catRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        iconsRef.current,
        { y: 60 },
        {
          y: -30,
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        catRef.current,
        { y: 120 },
        {
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.8,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <Box
      ref={wrapperRef}
      sx={{
        height: "100vh",
        position: "relative",
        backgroundColor: "transparent",
        overflow: "hidden",
      }}
    >
      <Box
        ref={iconsRef}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: { xs: "28px", sm: "36px", md: "48px" },
          pt: { xs: "50vh", md: "38vh" },
          fontSize: { xs: "44px", sm: "50px", md: "56px" },
        }}
      >
        {CONTACTS.map(({ icon, href, label }) => (
          <Link
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            sx={{
              color: "var(--black-primary)",
              display: "flex",
              opacity: 0.85,
              transition: "transform 0.2s ease, opacity 0.2s ease",
              "&:hover": { transform: "scale(1.15)", opacity: 1 },
            }}
          >
            {icon}
          </Link>
        ))}
      </Box>

      <Box
        ref={catRef}
        sx={{
          position: "absolute",
          bottom: "-20px",
          left: "50%",
          transform: "translateX(-50%)",
          width: { xs: "80vw", sm: "60vw", md: "45vw", lg: "38vw" },
          maxWidth: "560px",
        }}
      >
        <Box
          sx={{
            width: "110%",
            bottom: 20,
            marginLeft: { xs: -3, md: -5 },
            position: "fixed",
          }}
        >
          <img
            src={ImageCat}
            alt="Faizhal Ahmad S."
            style={{ width: "100%", height: "auto" }}
          />
        </Box>
        <Box
          sx={{ position: "absolute", zIndex: 999, bottom: 10, width: "100%" }}
        >
          <PeekingCat />
        </Box>
      </Box>
    </Box>
  );
};

export default Contact;
