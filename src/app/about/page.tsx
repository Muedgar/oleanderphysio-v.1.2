import Image from "next/image";
import { ExternalLink, HeartPulse, Mail, ShieldCheck, Users } from "lucide-react";

import {
  aboutPage,
  clinicVideo,
  clinics,
  communityActivities,
  educationVideos,
  ourStory,
  publishedPatientStories,
  siteConfig,
  teamMembers,
  testimonials,
  values,
} from "../../../content";
import { createPageMetadata } from "@/lib/seo";
import { BookBlock } from "@/components/clinic/book-block";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { AfricaMap } from "@/components/story/africa-map";
import { EducationVideoCard } from "@/components/story/education-video";
import { TestimonialCard } from "@/components/story/testimonial-card";
import { Button } from "@/components/ui/button";

export const metadata = createPageMetadata("about");

const valueIcons = [ShieldCheck, Users, HeartPulse] as const;

export default function About() {
  return (
    <>
      <PageHero
        eyebrow={siteConfig.tagline}
        title={aboutPage.title}
        description={aboutPage.intro}
        image={aboutPage.heroImage}
        imageAlt={aboutPage.heroImageAlt}
      />

      {/* Our story and vision */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="editorial-eyebrow">Our story and vision</p>
              <h2 className="editorial-title mt-5">{ourStory.closer}</h2>
              <p className="editorial-copy mt-6">{ourStory.body}</p>
              <ol className="mt-8 grid gap-3 sm:grid-cols-3">
                {ourStory.timeline.map((step) => (
                  <li key={step.year} className="rounded-lg border border-border p-4">
                    <span className="block font-display text-2xl font-semibold text-primary">
                      {step.year}
                    </span>
                    <span className="mt-1 block font-bold">{step.label}</span>
                    <span className="block text-sm text-muted-foreground">{step.detail}</span>
                  </li>
                ))}
              </ol>
            </div>
            <AfricaMap className="mx-auto w-full max-w-md" />
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section tone="muted">
        <Container>
          <SectionHeading
            eyebrow="Our values"
            title="Move better, recover stronger, live healthier."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = valueIcons[index] ?? ShieldCheck;
              return (
                <div key={value.title} className="rounded-lg border border-border bg-background p-6">
                  <span className="flex size-11 items-center justify-center rounded-md bg-secondary text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{value.title}</h3>
                  <p className="mt-2 leading-7 text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* In the community */}
      <Section id="community" className="scroll-mt-28">
        <Container>
          <SectionHeading
            eyebrow="In the community"
            title="Care that reaches beyond the clinic."
            description="Workshops, health talks and outreach in The Gambia and Rwanda."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {communityActivities.map((activity) => (
              <article
                key={activity.title}
                className="overflow-hidden rounded-lg border border-border bg-card"
              >
                <div className="relative aspect-[4/3] bg-secondary">
                  {activity.image ? (
                    <Image
                      src={activity.image}
                      alt={activity.imageAlt ?? ""}
                      fill
                      className="editorial-image"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Users className="size-10 text-primary/60" aria-hidden="true" />
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase text-primary">{activity.place}</p>
                  <h3 className="mt-1.5 text-lg font-bold leading-snug">{activity.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
                    {activity.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            {clinics.map((clinic) => (
              <Button key={clinic.id} asChild variant="outline">
                <a
                  href={`mailto:${clinic.email}?subject=${encodeURIComponent("Partnership with Oleander")}`}
                >
                  <Mail aria-hidden="true" />
                  Partner with us in {clinic.shortLabel}
                </a>
              </Button>
            ))}
          </div>
        </Container>
      </Section>

      {/* Testimonials */}
      <Section tone="muted">
        <Container>
          <SectionHeading eyebrow="What partners say" title="Trusted by teams and institutions." />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.quote} testimonial={testimonial} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Patient stories: only stories with written consent are shown */}
      {publishedPatientStories.length ? (
        <Section>
          <Container>
            <SectionHeading eyebrow="Patient stories" title="Back to the life they know." />
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {publishedPatientStories.map((story) => (
                <article key={story.title} className="rounded-lg border border-border bg-card p-6">
                  <p className="text-xs font-bold uppercase text-primary">The Gambia</p>
                  <h3 className="mt-2 text-xl font-bold leading-snug">{story.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{story.body}</p>
                  {story.videoUrl ? (
                    <a
                      href={story.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
                    >
                      Watch the video on TikTok
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Videos */}
      <Section tone="muted">
        <Container>
          <SectionHeading
            eyebrow="Learn with Oleander"
            title="Short videos from our physiotherapists."
            description="Watch in English or Kinyarwanda."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:max-w-3xl">
            {clinicVideo.src ? (
              <figure className="overflow-hidden rounded-lg border border-border bg-card p-4 sm:col-span-2">
                <video
                  className="w-full rounded-md"
                  controls
                  playsInline
                  preload="none"
                  poster={clinicVideo.poster}
                >
                  <source src={clinicVideo.src} type="video/mp4" />
                </video>
                <figcaption className="mt-3 font-bold">Inside Oleander</figcaption>
              </figure>
            ) : null}
            {educationVideos.map((video) => (
              <EducationVideoCard key={video.id} video={video} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Team: hidden until members are added in content/story.ts */}
      {teamMembers.length ? (
        <Section>
          <Container>
            <SectionHeading eyebrow="Our team" title="The people behind your recovery." />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member) => (
                <li key={member.name} className="rounded-lg border border-border p-5">
                  <p className="font-bold">{member.name}</p>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {/* Founder line */}
      <Section className="py-12 md:py-14">
        <Container>
          <p className="mx-auto max-w-2xl text-center text-sm leading-7 text-muted-foreground">
            {ourStory.founderLine}
          </p>
        </Container>
      </Section>

      <BookBlock />
    </>
  );
}
