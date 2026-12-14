import Link from "next/link";
import { ArrowRight, CalendarDays, Star } from "lucide-react";

import {
  clinicImages,
  clinics,
  homePage,
  imageAltText,
  ourStory,
  serviceGroups,
  services,
  testimonials,
  videosIn,
} from "../../content";
import { BookBlock } from "@/components/clinic/book-block";
import { ImmersiveHero } from "@/components/layout/immersive-hero";
import { Container } from "@/components/layout/container";
import { DiamondImage } from "@/components/layout/diamond-image";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ServiceIcon } from "@/components/services/service-icon";
import { StatTiles } from "@/components/story/stat-tiles";
import { QuotesBlock } from "@/components/story/quotes-block";
import { VideoCard } from "@/components/video/video-card";
import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("home");

export default function Home() {
  const tips = videosIn("tips").slice(0, 3);

  return (
    <>
      <ImmersiveHero
        eyebrow={homePage.eyebrow}
        title={homePage.title}
        titleLight={homePage.titleLight}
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

      {/* Who we are */}
      <Section>
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <SectionHeading
                eyebrow="Who we are"
                title={ourStory.closer.split(".")[0] + "."}
                titleLight="Across Africa tomorrow."
              />
              <p className="mt-6 text-lg leading-8 text-foreground" data-reveal>
                {homePage.aboutLead}
              </p>
              <p className="editorial-copy mt-4" data-reveal>
                {ourStory.body}
              </p>
              <StatTiles className="mt-8" />
              <Button asChild variant="outline" className="mt-8" data-reveal>
                <Link href="/about/">
                  About Oleander
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <DiamondImage
              src={clinicImages.treatmentSession}
              alt={imageAltText.treatmentSession}
              className="mx-auto w-full max-w-sm"
            />
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section tone="muted">
        <Container>
          <SectionHeading
            eyebrow="Our clinic"
            title="Specialist"
            titleLight="services"
            description={homePage.servicesIntro}
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <li key={service.slug} data-reveal data-reveal-delay={String((index % 4) * 0.06)}>
                <Link
                  href={`/services/#${service.slug}`}
                  className="focus-ring card-lift flex h-full flex-col rounded-2xl border border-clinic-mint bg-white p-5"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-white">
                    <ServiceIcon slug={service.slug} className="size-5" />
                  </span>
                  <span className="mt-4 font-bold leading-snug">{service.title}</span>
                  <span className="mt-1 text-sm leading-6 text-muted-foreground">
                    {service.summary}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Pathways, styled like the brochure's package cards */}
      <section className="relative isolate overflow-hidden bg-clinic-ink py-20 text-white md:py-28">
        <Container>
          <SectionHeading
            inverse
            eyebrow="Care pathways"
            title="Four ways back"
            titleLight="into confident movement."
            description={homePage.pathwaysIntro}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceGroups.map((group, index) => (
              <Link
                key={group.id}
                href={`/services/#${group.id}`}
                data-reveal
                data-reveal-delay={String(index * 0.08)}
                className="focus-ring card-lift group flex flex-col rounded-2xl border border-white/10 bg-white/[0.06] p-6 ring-offset-clinic-ink hover:bg-white/10"
              >
                <span className="w-fit rounded-md bg-clinic-aqua px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-clinic-ink">
                  {group.eyebrow}
                </span>
                <h3 className="mt-4 text-xl font-bold leading-snug">{group.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-6 text-white/75">
                  {group.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-clinic-aqua">
                  See services
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Learn with Oleander */}
      <Section>
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Learn with Oleander"
              title="Health tips"
              titleLight="from our physiotherapists."
              description="Short videos, some in English and Kinyarwanda."
            />
            <Button asChild variant="outline" data-reveal>
              <Link href="/videos/">
                All videos
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-3">
            {tips.map((video, index) => (
              <div key={video.id} data-reveal data-reveal-delay={String(index * 0.08)}>
                <VideoCard video={video} />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* What clients said */}
      <QuotesBlock testimonials={testimonials}>
        <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap" data-reveal>
          {clinics.map((clinic) => (
            <Button
              key={clinic.id}
              asChild
              variant="secondary"
              className="bg-white/10 text-white border border-white/20 hover:bg-white hover:text-clinic-ink"
            >
              <a href={clinic.reviewUrl} target="_blank" rel="noopener noreferrer">
                <Star aria-hidden="true" />
                Reviews of our {clinic.shortLabel} clinic on Google
              </a>
            </Button>
          ))}
        </div>
      </QuotesBlock>

      <BookBlock />
    </>
  );
}
