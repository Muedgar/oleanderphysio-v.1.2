"use client";

import { useEffect, useRef, useState } from "react";

// Counts up to a number when it scrolls into view.
export function CountUp({ value, duration = 1600 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = value > 1000 ? value - 40 : 0;
    setShown(start);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const began = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - began) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(Math.round(start + (value - start) * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    // Safety net: always end on the real number.
    const fallback = window.setTimeout(() => setShown(value), 8000);
    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref} aria-label={String(value)}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
