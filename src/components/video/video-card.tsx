"use client";

import { Play } from "lucide-react";
import { useState } from "react";

import type { ClinicVideo } from "../../../content";
import { youTubeId } from "@/lib/youtube";
import { cn } from "@/lib/utils";

type VideoCardProps = {
  video: ClinicVideo;
  className?: string;
  /** "portrait" for phone videos, "landscape" for wide ones. */
  shape?: "portrait" | "landscape";
  showText?: boolean;
};

// Plays an uploaded .mp4 or a YouTube link. Nothing loads until the person
// taps play, so videos never slow the page down.
export function VideoCard({
  video,
  className,
  shape,
  showText = true,
}: VideoCardProps) {
  const [index, setIndex] = useState(0);
  const finalShape = shape ?? video.shape ?? "portrait";
  const [playing, setPlaying] = useState(false);
  const source = video.sources[Math.min(index, video.sources.length - 1)];
  const ytId = youTubeId(source.src);
  const poster = source.poster ?? (ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : undefined);

  return (
    <figure
      className={cn(
        "card-lift flex flex-col overflow-hidden rounded-2xl border border-border bg-card",
        className,
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden bg-clinic-ink",
          finalShape === "portrait" ? "aspect-[9/16]" : "aspect-video",
        )}
      >
        {playing ? (
          ytId ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              key={source.src}
              className="absolute inset-0 h-full w-full object-contain"
              controls
              autoPlay
              playsInline
              poster={poster}
            >
              <source src={source.src} type="video/mp4" />
              Your browser cannot play this video.
            </video>
          )
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="focus-ring group absolute inset-0 h-full w-full"
            aria-label={`Play video: ${video.title}${source.language ? ` (${source.language})` : ""}`}
          >
            {poster ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={poster}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : !ytId ? (
              // No cover picture uploaded: show the video's first frame.
              <video
                src={`${source.src}#t=0.5`}
                preload="metadata"
                muted
                playsInline
                aria-hidden="true"
                tabIndex={-1}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
            ) : null}
            <span className="absolute inset-0 bg-gradient-to-t from-clinic-ink/70 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-primary shadow-soft transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      {showText ? (
        <figcaption className="flex flex-1 flex-col p-4">
          <p className="font-bold leading-snug text-foreground">{video.title}</p>
          {video.description ? (
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{video.description}</p>
          ) : null}
          {video.sources.length > 1 ? (
            <div
              role="radiogroup"
              aria-label={`Language for ${video.title}`}
              className="mt-3 inline-flex w-fit rounded-full bg-muted p-0.5"
            >
              {video.sources.map((item, i) => (
                <button
                  key={item.src}
                  type="button"
                  role="radio"
                  aria-checked={i === index}
                  onClick={() => {
                    setIndex(i);
                    setPlaying(false);
                  }}
                  className={cn(
                    "focus-ring rounded-full px-3 py-1 text-xs font-semibold",
                    i === index ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.language ?? `Version ${i + 1}`}
                </button>
              ))}
            </div>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
