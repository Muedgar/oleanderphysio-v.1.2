"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Fades and lifts every [data-reveal] element into view as you scroll.
// Runs again after each page change. Content stays visible if JS is off or
// the person prefers reduced motion.
export function RevealLayer() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    elements.forEach((element) => {
      const delay = element.dataset.revealDelay;
      if (delay) element.style.setProperty("--reveal-delay", `${delay}s`);
      // Anything already on screen shows straight away.
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        requestAnimationFrame(() => element.classList.add("is-visible"));
      } else {
        observer.observe(element);
      }
    });

    root.classList.add("anim-ready");

    // Safety net: never leave content hidden.
    const fallback = window.setTimeout(() => {
      elements.forEach((element) => element.classList.add("is-visible"));
    }, 6000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [pathname]);

  return null;
}
