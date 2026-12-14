import type { ReactNode } from "react";

import type { Testimonial } from "../../../content";
import { Container } from "@/components/layout/container";

// "What clients said" panel, in the brochure's dark style.
export function QuotesBlock({
  testimonials,
  children,
}: {
  testimonials: Testimonial[];
  children?: ReactNode;
}) {
  return (
    <section className="bg-clinic-ink py-20 text-white md:py-24">
      <Container>
        <div className="flex flex-col gap-2 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between" data-reveal>
          <h2 className="text-sm font-bold uppercase tracking-[0.22em]">What clients said</h2>
          <p className="text-sm text-white/60">Sport · Banking · Technology · Airport operations</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <figure
              key={testimonial.quote}
              data-reveal
              data-reveal-delay={String(index * 0.08)}
              className="flex flex-col rounded-2xl bg-white/[0.06] p-6 border border-white/10"
            >
              <span className="text-4xl font-extrabold leading-none text-clinic-aqua" aria-hidden="true">
                “
              </span>
              <blockquote className="mt-2 flex-1 italic leading-7 text-white/90">
                {testimonial.quote}
              </blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-clinic-aqua">
                {testimonial.credit}
              </figcaption>
            </figure>
          ))}
        </div>
        {children}
      </Container>
    </section>
  );
}
