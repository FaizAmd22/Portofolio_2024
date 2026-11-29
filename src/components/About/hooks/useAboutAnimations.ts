import { useLayoutEffect, RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCROLL_TIMELINE } from "../constants";

gsap.registerPlugin(ScrollTrigger);

interface UseAboutAnimationsRefs {
  wrapperRef: RefObject<HTMLDivElement>;
  stickyRef: RefObject<HTMLDivElement>;
  photoRef: RefObject<HTMLDivElement>;
  leftCardRef: RefObject<HTMLDivElement>;
  rightCardRef: RefObject<HTMLDivElement>;
}

/**
 * Custom hook untuk mengelola semua animasi GSAP di section About.
 * Urutan sequential: Foto -> Left Card -> Right Card -> Fade out.
 *
 * Struktur ini sengaja mengikuti versi asli yang sudah terbukti bekerja:
 * - gsap.set initial state di LUAR gsap.context
 * - animasi scroll di DALAM gsap.context (auto cleanup via ctx.revert)
 */
export const useAboutAnimations = ({
  wrapperRef,
  stickyRef,
  photoRef,
  leftCardRef,
  rightCardRef,
}: UseAboutAnimationsRefs) => {
  useLayoutEffect(() => {
    const w = wrapperRef.current;
    if (!w) return;

    const vw = window.innerWidth;
    const xLeft = vw >= 1200 ? 200 : vw >= 900 ? 140 : vw >= 600 ? 80 : 0;
    const xRight = -xLeft;

    // Initial states (di luar ctx)
    gsap.set(photoRef.current, { opacity: 0, y: 40 });
    gsap.set(leftCardRef.current, { opacity: 0, y: 80, x: xLeft });
    gsap.set(rightCardRef.current, { opacity: 0, y: 80, x: xRight });

    const ctx = gsap.context(() => {
      // 1. Foto: fade in + slide up
      gsap.to(photoRef.current, {
        opacity: 1,
        y: 0,
        ease: "power2.out",
        scrollTrigger: {
          trigger: w,
          start: SCROLL_TIMELINE.photoIn.start,
          end: SCROLL_TIMELINE.photoIn.end,
          scrub: 1.2,
        },
      });

      // 2. Left Card: fade in -> hold -> fade out (durasi 15 / 68 / 17)
      const tlLeft = gsap.timeline({
        scrollTrigger: {
          trigger: w,
          start: SCROLL_TIMELINE.leftCard.start,
          end: SCROLL_TIMELINE.leftCard.end,
          scrub: 0.7,
        },
      });

      tlLeft
        .to(leftCardRef.current, {
          opacity: 1,
          y: 0,
          ease: "power3.out",
          duration: 15,
        })
        .to(leftCardRef.current, { opacity: 1, duration: 68 })
        .to(leftCardRef.current, {
          opacity: 0,
          y: -150,
          ease: "power3.in",
          duration: 17,
        });

      // 3. Right Card: fade in setelah left card selesai
      gsap.to(rightCardRef.current, {
        opacity: 1,
        y: 0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: w,
          start: SCROLL_TIMELINE.rightCardIn.start,
          end: SCROLL_TIMELINE.rightCardIn.end,
          scrub: 0.7,
        },
      });

      // 4. Sticky wrapper: fade out sebelum pindah section
      gsap.fromTo(
        stickyRef.current,
        { opacity: 1 },
        {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: w,
            start: SCROLL_TIMELINE.stickyFadeOut.start,
            end: SCROLL_TIMELINE.stickyFadeOut.end,
            scrub: 0.8,
            onLeave: () => {
              gsap.set(stickyRef.current, { display: "none" });
            },
            onEnterBack: () => {
              gsap.set(stickyRef.current, { display: "block", opacity: 0 });
            },
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, [wrapperRef, stickyRef, photoRef, leftCardRef, rightCardRef]);
};