import Image from "next/image";

import { imageAspect } from "../../../content";
import { cn } from "@/lib/utils";

// Photo framed at its own shape, so the whole picture shows, with the
// brochure's rounded corners and a soft aqua accent behind it.
export function DiamondImage({
  src,
  alt,
  className,
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const aspect = imageAspect(src);
  const portrait = aspect < 1;
  return (
    <div
      className={cn("relative mx-auto w-full", portrait ? "max-w-[20rem] md:max-w-[24rem]" : "max-w-[34rem]", className)}
      data-reveal="image"
    >
      <span
        className="absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] bg-clinic-aqua/35"
        aria-hidden="true"
      />
      <div
        className="relative overflow-hidden rounded-[2rem] bg-clinic-mint shadow-soft"
        style={{ aspectRatio: String(aspect) }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className="object-cover"
          sizes="(min-width: 1024px) 40vw, 90vw"
        />
      </div>
    </div>
  );
}
