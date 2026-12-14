import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { clinicImages, conditions, imageAltText } from "../../../content";
import { createPageMetadata } from "@/lib/seo";
import { BookBlock } from "@/components/clinic/book-block";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";

export const metadata = createPageMetadata("conditions");

export default function Conditions() {
  return (
    <>
      <PageHero
        eyebrow="Common problems"
        title="Problems"
        titleLight="we treat"
        description="Plain-language guides to common problems, and how physiotherapy helps."
        image={clinicImages.treatmentSession}
        imageAlt={imageAltText.treatmentSession}
      />
      <Section className="py-12 md:py-16">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {conditions.map((condition, index) => (
              <li key={condition.slug} data-reveal data-reveal-delay={String((index % 3) * 0.08)}>
                <Link
                  href={`/conditions/${condition.slug}/`}
                  className="focus-ring card-lift group flex h-full flex-col rounded-2xl border border-clinic-mint bg-white p-6"
                >
                  <span className="text-xl font-bold">{condition.title}</span>
                  <span className="mt-2 flex-1 leading-7 text-muted-foreground">
                    {condition.summary}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Read more
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <BookBlock />
    </>
  );
}
