import Image from "next/image";

import { cn } from "@/lib/utils";

// Photo in the brochure's rounded-diamond frame.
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
  return (
    <div className={cn("p-[11%]", className)} data-reveal="image">
      <div className="diamond-frame">
        <div className="diamond-inner">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            className="object-cover"
            sizes="(min-width: 1024px) 30vw, 70vw"
          />
          <span className="absolute inset-0 bg-clinic-teal/10 mix-blend-multiply" />
        </div>
      </div>
    </div>
  );
}
