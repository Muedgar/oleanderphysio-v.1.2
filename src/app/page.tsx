import Link from "next/link";
import { ArrowRight, CalendarDays, Star } from "lucide-react";

import {
  clinics,
  educationVideos,
  featuredTestimonial,
  homePage,
  ourStory,
  serviceGroups,
  services,
} from "../../content";
import { BookBlock } from "@/components/clinic/book-block";
import { ImmersiveHero } from "@/components/layout/immersive-hero";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { RevealLayer } from "@/components/motion/reveal-layer";
import { ServiceIcon } from "@/components/services/service-icon";
import { EducationVideoCard } from "@/components/story/education-video";
import { TestimonialCard } from "@/components/story/testimonial-card";
import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("home");

export default function Home() {
  return (
    <>
      <RevealLayer />
      <ImmersiveHero
        eyebrow={homePage.eyebrow}
        title={homePage.title}
        description={homePage.intro}
        image={homePage.heroImage}
        imageAlt={homePage.heroImageAlt}
        primaryAction={{
          label: "Book an appointment",
          href: "/book/",
          icon: <CalendarDays aria-hidden="true" />,
        }}
        secondaryAction={{
          label: "Our services",
          href: "/services/",
          icon: <ArrowRight aria-hidden="true" />,
        }}
      />

      {/* Our story (short) */}
      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="editorial-eyebrow" data-reveal="fade">
                Our story
              </p>
              <h2 className="editorial-title mt-5" data-reveal="lift">
                {ourStory.closer}
              </h2>
              <p className="editorial-copy mt-6 max-w-2xl" data-reveal="fade">
                {ourStory.body}
              </p>
              <Button asChild variant="outline" className="mt-8">
                <Link href="/about/">
                  About Oleander
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <ol className="grid gap-px overflow-hidden rounded-lg border border-border bg-border">
              {ourStory.timeline.map((step) => (
                <li key={step.year} className="flex items-baseline gap-5 bg-background p-5 md:p-6">
                  <span className="w-16 shrink-0 font-display text-3xl font-semibold text-primary">
                    {step.year}
                  </span>
                  <span>
                    <span className="block text-lg font-bold">{step.label}</span>
                    <span className="block text-muted-foreground">{step.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* Pathways: the same four as the Services page */}
      <Section tone="muted">
        <Container>
          <SectionHeading
            eyebrow="Care pathways"
            title="Four ways back into confident movement."
            description={homePage.pathwaysIntro}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceGroups.map((group) => (
              <Link
                key={group.id}
                href={`/services/#${group.id}`}
                className="focus-ring group rounded-lg border border-border bg-background p-6 transition-shadow hover:shadow-clinic-card"
              >
                <p className="text-sm font-bold text-primary">{group.eyebrow}</p>
                <h3 className="mt-4 text-xl font-bold leading-snug">{group.title}</h3>
                <p className="mt-3 text-[15px] leading-6 text-muted-foreground">
                  {group.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  See services
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Services grid */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="Specialist physiotherapy and rehabilitation."
            description={homePage.servicesIntro}
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/#${service.slug}`}
                  className="focus-ring flex h-full gap-4 rounded-lg border border-border p-5 transition-colors hover:bg-muted"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
                    <ServiceIcon slug={service.slug} className="size-5" />
                  </span>
                  <span>
                    <span className="block font-bold">{service.title}</span>
                    <span className="mt-1 block text-[15px] leading-6 text-muted-foreground">
                      {service.summary}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Learn with Oleander */}
      <Section tone="muted">
        <Container>
          <SectionHeading
            eyebrow="Learn with Oleander"
            title="Short videos from our physiotherapists."
            description="Watch in English or Kinyarwanda."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:max-w-3xl">
            {educationVideos.map((video) => (
              <EducationVideoCard key={video.id} video={video} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Proof */}
      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <TestimonialCard testimonial={featuredTestimonial} />
            <div>
              <p className="editorial-eyebrow">Reviews</p>
              <h2 className="mt-4 text-2xl font-bold">See what patients say on Google</h2>
              <div className="mt-5 grid gap-2.5">
                {clinics.map((clinic) => (
                  <Button key={clinic.id} asChild variant="outline" className="justify-start">
                    <a href={clinic.reviewUrl} target="_blank" rel="noopener noreferrer">
                      <Star aria-hidden="true" className="text-accent" />
                      {clinic.shortLabel} clinic on Google
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <BookBlock />
    </>
  );
}
