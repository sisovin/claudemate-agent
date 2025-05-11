"use client";

import { useState, useEffect } from "react";

/**
 * Custom hook for responsive design
 * @param query CSS media query string (e.g., '(min-width: 768px)')
 * @returns Boolean indicating if the media query matches
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    // Default to true on server or if window.matchMedia is not available
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia === "undefined"
    ) {
      return;
    }

    const media = window.matchMedia(query);

    // Set initial value
    setMatches(media.matches);

    // Create event listener
    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    // Add the listener to watch for changes
    media.addEventListener("change", listener);

    // Clean up listener on component unmount
    return () => {
      media.removeEventListener("change", listener);
    };
  }, [query]);

  return matches;
}
