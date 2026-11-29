import { useRef, useLayoutEffect, useEffect } from "react";
import { Box } from "@mui/material";
import { gsap } from "gsap";
import type { ScreenStackProps } from "./types";

const DUR = 0.45;

export const ScreenStack = ({ images, active, alt }: ScreenStackProps) => {
  const refs = useRef<(HTMLDivElement | null)[]>(
    Array(images.length).fill(null)
  );
  const isFirstRender = useRef(true);

  useLayoutEffect(() => {
    refs.current.forEach((el, i) => {
      if (el) gsap.set(el, { opacity: i === active ? 1 : 0 });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    refs.current.forEach((el, i) => {
      if (!el) return;
      gsap.killTweensOf(el);
      gsap.to(el, {
        opacity: i === active ? 1 : 0,
        duration: DUR,
        ease: "power2.inOut",
      });
    });
  }, [active]);

  return (
    <>
      {images.map((src, i) => (
        <Box
          key={i}
          ref={(el) => {
            refs.current[i] = el as HTMLDivElement | null;
          }}
          component="img"
          src={src}
          alt={alt}
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
            display: "block",
          }}
        />
      ))}
    </>
  );
};

export default ScreenStack;
