import { useRef, useLayoutEffect, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Box } from "@mui/material";
import { gsap } from "gsap";
import {
  HiOutlineX,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from "react-icons/hi";
import type { LightboxProps } from "./types";

export const Lightbox = ({
  images,
  initialIndex,
  alt,
  onClose,
}: LightboxProps) => {
  const N = images.length;
  const [index, setIndex] = useState(initialIndex);

  const overlayRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLDivElement | null)[]>(Array(N).fill(null));
  const isFirstRender = useRef(true);

  useLayoutEffect(() => {
    gsap.set(overlayRef.current, { opacity: 0 });
    gsap.to(overlayRef.current, {
      opacity: 1,
      duration: 0.25,
      ease: "power2.out",
    });
    imgRefs.current.forEach((el, i) => {
      if (el) gsap.set(el, { opacity: i === initialIndex ? 1 : 0 });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    imgRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.killTweensOf(el);
      gsap.to(el, {
        opacity: i === index ? 1 : 0,
        duration: 0.35,
        ease: "power2.inOut",
      });
    });
  }, [index]);

  const close = () => {
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
      onComplete: onClose,
    });
  };
  const goPrev = () => setIndex((i) => (i - 1 + N) % N);
  const goNext = () => setIndex((i) => (i + 1) % N);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const arrowSx = {
    position: "absolute" as const,
    top: "50%",
    transform: "translateY(-50%)",
    color: "var(--white-primary)",
    fontSize: "28px",
    cursor: "pointer",
    opacity: 0.65,
    transition: "opacity 0.2s",
    "&:hover": { opacity: 1 },
  };

  return createPortal(
    <Box
      ref={overlayRef}
      onClick={close}
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "rgba(20,18,18,0.94)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box
        onClick={(e) => {
          e.stopPropagation();
          close();
        }}
        sx={{
          position: "absolute",
          top: { xs: "20px", md: "32px" },
          right: { xs: "20px", md: "40px" },
          color: "var(--white-primary)",
          fontSize: "26px",
          cursor: "pointer",
          opacity: 0.75,
          transition: "opacity 0.2s",
          "&:hover": { opacity: 1 },
        }}
      >
        <HiOutlineX />
      </Box>

      {N > 1 && (
        <Box
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          sx={{ ...arrowSx, left: { xs: "12px", md: "32px" } }}
        >
          <HiOutlineChevronLeft />
        </Box>
      )}
      {N > 1 && (
        <Box
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          sx={{ ...arrowSx, right: { xs: "12px", md: "32px" } }}
        >
          <HiOutlineChevronRight />
        </Box>
      )}

      <Box
        onClick={(e) => e.stopPropagation()}
        sx={{ position: "relative", width: "90vw", height: "80vh" }}
      >
        {images.map((src, i) => (
          <Box
            key={i}
            ref={(el: HTMLDivElement | null) => (imgRefs.current[i] = el)}
            component="img"
            src={src}
            alt={alt}
            sx={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              display: "block",
            }}
          />
        ))}
      </Box>

      {N > 1 && (
        <Box
          onClick={(e) => e.stopPropagation()}
          sx={{
            position: "absolute",
            bottom: { xs: "16px", md: "28px" },
            left: "50%",
            transform: "translateX(-50%)",
            color: "rgba(246,244,244,0.6)",
            fontSize: "11px",
            fontFamily: "Georgia, serif",
            letterSpacing: "0.15em",
          }}
        >
          {String(index + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
        </Box>
      )}
    </Box>,
    document.body
  );
};

export default Lightbox;
