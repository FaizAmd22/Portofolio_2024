import { useState, useEffect } from "react";

/**
 * Custom hook to subscribe to window resize/orientation changes with debouncing.
 * Ensures DRY across Home, AllProjects, and responsive components.
 */
export const useWindowWidth = (debounceMs = 150): number => {
  const [width, setWidth] = useState<number>(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280
  );

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const handleResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        setWidth(window.innerWidth);
      }, debounceMs);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, [debounceMs]);

  return width;
};
