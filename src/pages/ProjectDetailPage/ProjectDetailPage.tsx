/* eslint-disable react-hooks/exhaustive-deps */
import { useRef, useLayoutEffect, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { gsap } from "gsap";
import ImageShowcase from "../../components/Project/components/ImageShowcase";
import DescriptionPart from "../../components/Project/components/DescriptionPart";
import { usePageTransition } from "../../components/PageTransition";
import { findProjectBySlug } from "../../components/Project/constant";
import type {
  ProjectDetailPageProps,
  DetailPageLocationState,
} from "./types";
import ProjectDetailHeader from "./ProjectDetailHeader";
import ProjectDetailHero from "./ProjectDetailHero";

const ProjectDetailPage = ({ isModal = false }: ProjectDetailPageProps) => {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { go } = usePageTransition();

  const project = slug ? findProjectBySlug(slug) : undefined;

  const overlayRef = useRef<HTMLDivElement>(null);
  const animImgRef = useRef<HTMLDivElement>(null);
  const naturalImgRef = useRef<HTMLDivElement>(null);
  const backBtnRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isClosingRef = useRef(false);

  const state = location.state as DetailPageLocationState | null;
  const sourceRect = state?.sourceRect;

  useLayoutEffect(() => {
    const W = window.innerWidth;

    if (sourceRect) {
      document.documentElement.style.overflow = "hidden";

      gsap.set(naturalImgRef.current, { opacity: 0 });
      gsap.set(backBtnRef.current, { opacity: 0 });
      gsap.set(contentRef.current, { opacity: 0, y: 40 });

      gsap.set(animImgRef.current, {
        display: "block",
        top: sourceRect.top,
        left: sourceRect.left,
        width: sourceRect.width,
        height: sourceRect.height,
        borderRadius: "4px",
      });

      if (overlayRef.current) {
        gsap.set(overlayRef.current, { visibility: "visible", opacity: 1 });
      }

      gsap.to(animImgRef.current, {
        top: 0,
        left: 0,
        width: W,
        height: "90vh",
        borderRadius: 0,
        duration: 0.65,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.set(naturalImgRef.current, { opacity: 1 });
          gsap.set(animImgRef.current, { display: "none" });
        },
      });

      gsap.to(backBtnRef.current, { opacity: 1, delay: 0.4, duration: 0.35 });
      gsap.to(contentRef.current, {
        opacity: 1,
        y: 0,
        delay: 0.55,
        duration: 0.45,
        ease: "power2.out",
      });

      return () => {
        document.documentElement.style.overflow = "";
      };
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
      if (naturalImgRef.current) {
        gsap.fromTo(
          naturalImgRef.current,
          { opacity: 0, scale: 1.04 },
          { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" }
        );
      }
      if (backBtnRef.current) {
        gsap.fromTo(
          backBtnRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.5, delay: 0.2 }
        );
      }
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: "power2.out" }
        );
      }
      if (overlayRef.current) {
        gsap.set(overlayRef.current, { visibility: "visible", opacity: 1 });
      }
    }
  }, [slug]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isClosingRef.current) {
        handleBack();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sourceRect]);

  const handleBack = () => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    if (sourceRect && animImgRef.current && naturalImgRef.current) {
      if (overlayRef.current) {
        overlayRef.current.scrollTop = 0;
      }

      gsap.to([contentRef.current, backBtnRef.current], {
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
      });

      gsap.set(animImgRef.current, {
        display: "block",
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: "90vh",
        borderRadius: 0,
      });
      gsap.set(naturalImgRef.current, { opacity: 0 });

      gsap.to(animImgRef.current, {
        top: sourceRect.top,
        left: sourceRect.left,
        width: sourceRect.width,
        height: sourceRect.height,
        borderRadius: "4px",
        delay: 0.1,
        duration: 0.55,
        ease: "power3.inOut",
        onComplete: () => {
          document.documentElement.style.overflow = "";
          navigate(-1);
        },
      });
    } else {
      const fromPath = state?.from || "/projects";
      go(fromPath);
    }
  };

  if (!project) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "var(--white-primary)",
          gap: 2,
        }}
      >
        <Typography variant="h5">Project not found</Typography>
        <Typography
          onClick={() => go("/projects")}
          sx={{
            cursor: "pointer",
            textDecoration: "underline",
            fontFamily: "Georgia, serif",
          }}
        >
          View all projects
        </Typography>
      </Box>
    );
  }

  return (
    <>
      {/* Shared animated image proxy for zoom transition */}
      {sourceRect && (
        <Box
          ref={animImgRef}
          sx={{
            position: "fixed",
            zIndex: 120,
            overflow: "hidden",
            pointerEvents: "none",
            display: "none",
          }}
        >
          {project.thumbnail ? (
            <Box
              component="img"
              src={project.thumbnail}
              alt={project.name}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          ) : (
            <Box
              sx={{ width: "100%", height: "100%", background: project.bg }}
            />
          )}
        </Box>
      )}

      {/* Detail overlay */}
      <Box
        ref={overlayRef}
        onWheel={(e) => {
          if (isModal) e.stopPropagation();
        }}
        sx={{
          position: isModal ? "fixed" : "relative",
          inset: isModal ? 0 : "auto",
          zIndex: isModal ? 110 : 1,
          backgroundColor: "var(--white-primary)",
          overflowY: isModal ? "auto" : "visible",
          minHeight: "100vh",
        }}
      >
        <ProjectDetailHero
          project={project}
          naturalImgRef={naturalImgRef}
          backBtnRef={backBtnRef}
          onBack={handleBack}
        />

        <Box
          ref={contentRef}
          sx={{
            px: { xs: 3, sm: 5, md: 10, lg: 14 },
            pt: { xs: 6, md: 8 },
            pb: { xs: 8, md: 12 },
          }}
        >
          <ProjectDetailHeader project={project} />

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column-reverse", lg: "row" },
              gap: { xs: 6, lg: 12 },
              mt: { xs: 6, md: 8 },
              alignItems: "flex-start",
            }}
          >
            <DescriptionPart project={project} />

            <Box sx={{ width: { xs: "100%", lg: "50%" } }}>
              {project.images && project.images.length > 0 && (
                <ImageShowcase images={project.images} alt={project.name} />
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default ProjectDetailPage;
