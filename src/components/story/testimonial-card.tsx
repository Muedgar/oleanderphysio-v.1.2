import { Quote } from "lucide-react";

import type { Testimonial } from "../../../content";
import { cn } from "@/lib/utils";

export function TestimonialCard({
  testimonial,
  className,
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "rounded-lg border border-border bg-card p-6 shadow-sm md:p-8",
        className,
      )}
    >
      <Quote className="size-8 text-primary" aria-hidden="true" />
      <blockquote className="mt-4 font-display text-xl leading-snug text-foreground md:text-2xl">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-5 text-sm font-semibold text-muted-foreground">
        {testimonial.credit}
      </figcaption>
    </figure>
  );
}
