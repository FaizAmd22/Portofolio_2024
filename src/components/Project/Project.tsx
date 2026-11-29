import { useRef, useLayoutEffect, useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS, getProjectSlug } from "./constant";
import type { ProjectProps } from "./types";
import ProjectCarouselImages from "./components/ProjectCarouselImages";
import ProjectCarouselTitles from "./components/ProjectCarouselTitles";
import ProjectCarouselThumbs from "./components/ProjectCarouselThumbs";
import ProjectShowMore from "./components/ProjectShowMore";

gsap.registerPlugin(ScrollTrigger);

const VISIBLE_COUNT = 6;
const DISPLAY_PROJECTS = PROJECTS.slice(0, VISIBLE_COUNT);
const N = DISPLAY_PROJECTS.length;
const DUR = 0.5;

// ScrollTrigger timeline percentages for Project section (total 650vh)
const SCROLL_TIMELINE = {
  bgCoverIn: { start: "top 35%", end: "top 10%" },
  bgCoverOut: { start: "88% top", end: "98% top" },
  textIn: { start: "top 25%", end: "top 5%" },
  textOut: { start: "8% top", end: "16% top" },
  // Opacity transition carousel diperpanjang (12% -> 28% = 16% dari 650vh = ~104vh scroll distance)
  carouselIn: { start: "12% top", end: "28% top" },
  carouselOut: { start: "86% top", end: "94% top" },
  carouselSwitch: { startPct: 0.28, endPct: 0.86 },
} as const;

const OVERLAY_BASE = {
  position: "fixed" as const,
  inset: 0,
  opacity: 0,
  visibility: "hidden" as const,
  pointerEvents: "none" as const,
};

const Project = (_props: ProjectProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const bgCoverRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const [active, setActive] = useState(0);
  const isFirstRender = useRef(true);

  const imageRefs = useRef<(HTMLDivElement | null)[]>(Array(N).fill(null));
  const titleRefs = useRef<(HTMLDivElement | null)[]>(Array(N).fill(null));
  const thumbRefs = useRef<(HTMLDivElement | null)[]>(Array(N).fill(null));
  const thumbLineRefs = useRef<(HTMLDivElement | null)[]>(Array(N).fill(null));

  useLayoutEffect(() => {
    if (
      !wrapperRef.current ||
      !bgCoverRef.current ||
      !textRef.current ||
      !carouselRef.current
    )
      return;

    gsap.set([bgCoverRef.current, textRef.current, carouselRef.current], {
      opacity: 0,
      visibility: "hidden",
      pointerEvents: "none",
    });

    for (let i = 0; i < N; i++) {
      const on = i === 0;
      if (imageRefs.current[i])
        gsap.set(imageRefs.current[i]!, { opacity: on ? 1 : 0 });
      if (titleRefs.current[i])
        gsap.set(titleRefs.current[i]!, { opacity: on ? 1 : 0 });
      if (thumbRefs.current[i])
        gsap.set(thumbRefs.current[i]!, { opacity: on ? 1 : 0.35 });
      if (thumbLineRefs.current[i])
        gsap.set(thumbLineRefs.current[i]!, {
          scaleX: on ? 1 : 0,
          opacity: on ? 1 : 0,
          transformOrigin: "left center",
        });
    }

    const ctx = gsap.context(() => {
      // 1. Background cover scroll reveals
      gsap.fromTo(
        bgCoverRef.current,
        { opacity: 0, visibility: "hidden" },
        {
          opacity: 1,
          visibility: "visible",
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: SCROLL_TIMELINE.bgCoverIn.start,
            end: SCROLL_TIMELINE.bgCoverIn.end,
            scrub: 0.8,
            onEnter: () =>
              gsap.set(bgCoverRef.current, { visibility: "visible" }),
            onLeaveBack: () =>
              gsap.set(bgCoverRef.current, {
                visibility: "hidden",
                opacity: 0,
              }),
          },
        }
      );
      gsap.fromTo(
        bgCoverRef.current,
        { opacity: 1 },
        {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: SCROLL_TIMELINE.bgCoverOut.start,
            end: SCROLL_TIMELINE.bgCoverOut.end,
            scrub: 0.8,
            onLeave: () =>
              gsap.set(bgCoverRef.current, { visibility: "hidden" }),
            onEnterBack: () =>
              gsap.set(bgCoverRef.current, {
                visibility: "visible",
                opacity: 1,
              }),
          },
        }
      );

      // 2. "What I've Done" text reveal & fade out
      gsap.fromTo(
        textRef.current,
        { opacity: 0, visibility: "hidden" },
        {
          opacity: 1,
          visibility: "visible",
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: SCROLL_TIMELINE.textIn.start,
            end: SCROLL_TIMELINE.textIn.end,
            scrub: 0.8,
            onEnter: () =>
              gsap.set(textRef.current, {
                pointerEvents: "auto",
                visibility: "visible",
              }),
            onLeaveBack: () =>
              gsap.set(textRef.current, {
                pointerEvents: "none",
                visibility: "hidden",
              }),
          },
        }
      );
      gsap.fromTo(
        textRef.current,
        { opacity: 1 },
        {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: SCROLL_TIMELINE.textOut.start,
            end: SCROLL_TIMELINE.textOut.end,
            scrub: 0.8,
            onLeave: () =>
              gsap.set(textRef.current, {
                pointerEvents: "none",
                visibility: "hidden",
              }),
            onEnterBack: () =>
              gsap.set(textRef.current, {
                pointerEvents: "auto",
                visibility: "visible",
              }),
          },
        }
      );

      // 3. Carousel wrapper opacity fade-in (rentang diperpanjang agar transisi mulus dan jelas)
      gsap.fromTo(
        carouselRef.current,
        { opacity: 0, visibility: "hidden" },
        {
          opacity: 1,
          visibility: "visible",
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: SCROLL_TIMELINE.carouselIn.start,
            end: SCROLL_TIMELINE.carouselIn.end,
            scrub: 1,
            onEnter: () =>
              gsap.set(carouselRef.current, {
                pointerEvents: "auto",
                visibility: "visible",
              }),
            onLeaveBack: () =>
              gsap.set(carouselRef.current, {
                pointerEvents: "none",
                visibility: "hidden",
              }),
          },
        }
      );
      gsap.fromTo(
        carouselRef.current,
        { opacity: 1 },
        {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: SCROLL_TIMELINE.carouselOut.start,
            end: SCROLL_TIMELINE.carouselOut.end,
            scrub: 1,
            onLeave: () =>
              gsap.set(carouselRef.current, {
                pointerEvents: "none",
                visibility: "hidden",
              }),
            onEnterBack: () =>
              gsap.set(carouselRef.current, {
                pointerEvents: "auto",
                visibility: "visible",
              }),
          },
        }
      );

      // 4. Scroll-driven sequential project switching (1 -> 6) dimulai setelah carousel 100% muncul
      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: `${SCROLL_TIMELINE.carouselSwitch.startPct * 100}% top`,
        end: `${SCROLL_TIMELINE.carouselSwitch.endPct * 100}% top`,
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const targetIndex = Math.min(
            N - 1,
            Math.max(0, Math.floor(progress * N))
          );
          setActive((prev) => (prev !== targetIndex ? targetIndex : prev));
        },
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const ease = "power2.inOut";
    for (let i = 0; i < N; i++) {
      const on = i === active;
      [
        imageRefs.current[i],
        titleRefs.current[i],
        thumbRefs.current[i],
        thumbLineRefs.current[i],
      ].forEach((el) => {
        if (el) gsap.killTweensOf(el);
      });
      if (imageRefs.current[i])
        gsap.to(imageRefs.current[i]!, {
          opacity: on ? 1 : 0,
          duration: DUR,
          ease,
        });
      if (titleRefs.current[i])
        gsap.to(titleRefs.current[i]!, {
          opacity: on ? 1 : 0,
          duration: DUR,
          ease,
        });
      if (thumbLineRefs.current[i])
        gsap.to(thumbLineRefs.current[i]!, {
          scaleX: on ? 1 : 0,
          opacity: on ? 1 : 0,
          duration: DUR,
          ease,
        });
      if (thumbRefs.current[i])
        gsap.to(thumbRefs.current[i]!, {
          opacity: on ? 1 : 0.35,
          duration: DUR,
          ease,
        });
    }
  }, [active]);

  const handleThumbClick = (index: number) => {
    setActive(index);
    if (wrapperRef.current) {
      const rect = wrapperRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const wrapperTop = rect.top + scrollTop;
      const wrapperH = wrapperRef.current.offsetHeight;

      const startPx =
        wrapperTop + wrapperH * SCROLL_TIMELINE.carouselSwitch.startPct;
      const endPx =
        wrapperTop + wrapperH * SCROLL_TIMELINE.carouselSwitch.endPct;
      const step = (endPx - startPx) / N;
      const targetY = startPx + (index + 0.5) * step;

      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const openDetail = () => {
    const imgEl = imageRefs.current[active];
    const rect = imgEl ? imgEl.getBoundingClientRect() : null;
    const p = DISPLAY_PROJECTS[active];
    const slug = getProjectSlug(p);
    navigate(`/projects/${slug}`, {
      state: {
        backgroundLocation: location,
        sourceRect: rect
          ? {
              top: rect.top,
              left: rect.left,
              width: rect.width,
              height: rect.height,
            }
          : null,
        from: "/",
      },
    });
  };

  return (
    <>
      <Box
        ref={bgCoverRef}
        sx={{
          ...OVERLAY_BASE,
          zIndex: 29,
          backgroundColor: "var(--white-primary)",
        }}
      />

      <Box
        ref={textRef}
        sx={{
          ...OVERLAY_BASE,
          zIndex: 30,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography
          sx={{
            color: "var(--black-primary)",
            fontSize: { xs: "36px", md: "52px", lg: "64px" },
            fontWeight: 300,
            letterSpacing: "0.05em",
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            userSelect: "none",
          }}
        >
          What I've Done
        </Typography>
      </Box>

      <Box
        ref={carouselRef}
        sx={{
          ...OVERLAY_BASE,
          zIndex: 30,
          backgroundColor: "var(--white-primary)",
        }}
      >
        <ProjectCarouselImages
          projects={DISPLAY_PROJECTS}
          active={active}
          imageRefs={imageRefs}
          onOpenDetail={openDetail}
        />

        <ProjectCarouselTitles
          projects={DISPLAY_PROJECTS}
          titleRefs={titleRefs}
        />

        <ProjectCarouselThumbs
          projects={DISPLAY_PROJECTS}
          thumbRefs={thumbRefs}
          thumbLineRefs={thumbLineRefs}
          onThumbClick={handleThumbClick}
        />

        <ProjectShowMore />
      </Box>

      <Box
        ref={wrapperRef}
        sx={{ height: "650vh", position: "relative", zIndex: 1 }}
      />
    </>
  );
};

export default Project;
