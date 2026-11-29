import { useEffect, useRef } from "react";
import { AUTO_SCROLL_SPEED, RESUME_IDLE_MS } from "../constants";

/**
 * Custom hook untuk menangani auto-scroll yang stabil.
 */
export const useAutoScroll = (
  isPaused: boolean,
  lastManualRef: React.MutableRefObject<number>
) => {
  // Gunakan ref untuk isPaused agar loop tick tidak perlu re-start saat state berubah
  const isPausedRef = useRef(isPaused);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    let lastTime = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const idleFor = now - lastManualRef.current;

      // Logika persis dari versi deploy + isPausedRef
      if (!isPausedRef.current && idleFor >= RESUME_IDLE_MS && dt > 0 && dt < 0.2) {
        const delta = AUTO_SCROLL_SPEED * dt;
        window.scrollBy(0, delta);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Loop berjalan terus secara stabil sejak mount
};
