"use client";

import { useState } from "react";

import type { EducationVideo } from "../../../content";
import { cn } from "@/lib/utils";

// Short educational video with an English / Kinyarwanda switch.
export function EducationVideoCard({
  video,
  className,
}: {
  video: EducationVideo;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const source = video.sources[index];

  return (
    <figure className={cn("rounded-lg border border-border bg-card p-4 shadow-sm", className)}>
      <div className="mx-auto aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-md bg-clinic-ink">
        <video
          key={source.src}
          className="h-full w-full object-cover"
          controls
          playsInline
          preload="none"
          poster={source.poster}
        >
          <source src={source.src} type="video/mp4" />
          Your browser cannot play this video.
        </video>
      </div>
      <figcaption className="mt-4">
        <p className="font-bold text-foreground">{video.title}</p>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">{video.description}</p>
        {video.sources.length > 1 ? (
          <div
            role="radiogroup"
            aria-label={`Language for ${video.title}`}
            className="mt-3 inline-flex rounded-full bg-muted p-0.5"
          >
            {video.sources.map((item, i) => (
              <button
                key={item.language}
                type="button"
                role="radio"
                aria-checked={i === index}
                onClick={() => setIndex(i)}
                className={cn(
                  "focus-ring rounded-full px-3 py-1 text-xs font-semibold",
                  i === index
                    ? "bg-primary text-white"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.language}
              </button>
            ))}
          </div>
        ) : null}
      </figcaption>
    </figure>
  );
}
