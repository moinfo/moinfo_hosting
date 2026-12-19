"use client";

import { useState, useEffect, useRef } from "react";

export function useAnimatedCounter(end: number, duration = 2000) {
  // Starts at the real value, not 0, so static/pre-hydration output (what a
  // crawler or a user sees before JS runs) never shows "0+"/"0%" alongside
  // other already-correct numbers on the page. The scroll-into-view count-up
  // still plays for JS users: the observer resets to 0 right as it starts.
  const [count, setCount] = useState(end);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          setCount(0);

          const startTime = Date.now();
          const timer = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            setCount(Math.floor(eased * end));

            if (progress >= 1) {
              clearInterval(timer);
              setCount(end);
            }
          }, 16);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  return { count, ref };
}
