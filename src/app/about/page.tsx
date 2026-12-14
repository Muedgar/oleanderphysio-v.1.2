import Link from "next/link";
import { ArrowRight, ExternalLink, HeartPulse, ShieldCheck, Users } from "lucide-react";

import {
  aboutPage,
  ourStory,
  publishedPatientStories,
  teamMembers,
  testimonials,
  values,
} from "../../../content";
import { getVideo } from "../../../content/videos";
import { createPageMetadata } from "@/lib/seo";
import { BookBlock } from "@/components/clinic/book-block";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { AfricaMap } from "@/components/story/africa-map";
import { QuotesBlock } from "@/components/story/quotes-block";
import { VideoCard } from "@/components/video/video-card";
import { Button } from "@/components/ui/button";

export const metadata = createPageMetadata("about");

const valueIcons = [ShieldCheck, Users, HeartPulse] as const;

export default function About() {
  const tour = getVideo("clinic-tour-rwanda");

  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title={aboutPage.title}
        titleLight={aboutPage.titleLight}
        description={aboutPage.intro}
        image={aboutPage.heroImage}
        imageAlt={aboutPage.heroImageAlt}
      />

      {/* Our story and vision */}
      <Section>
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <SectionHeading
                eyebrow="Our story and vision"
                title="Two countries today."
                titleLight="Across Africa tomorrow."
              />
              <p className="editorial-copy mt-6" data-reveal>
                {ourStory.body}
              </p>
              <ol className="mt-8 grid gap-3 sm:grid-cols-3">
                {ourStory.timeline.map((step, index) => (
                  <li
                    key={step.year}
                    data-reveal
                    data-reveal-delay={String(index * 0.1)}
                    className="rounded-2xl border border-clinic-mint bg-clinic-ice p-4"
                  >
                    <span className="block text-2xl font-extrabold text-primary">{step.year}</span>
                    <span className="mt-1 block font-bold">{step.label}</span>
                    <span className="block text-sm text-muted-foreground">{step.detail}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div data-reveal="image">
              <AfricaMap className="mx-auto w-full max-w-md" />
            </div>
          </div>
        </Container>
      </Section>

      {/* Inside Oleander */}
      {tour ? (
        <Section tone="muted">
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <SectionHeading
                  eyebrow="Inside Oleander Physio Clinic"
                  title="See where"
                  titleLight="your recovery happens."
                  description="Built for rehabilitation: treatment rooms, a rehab room with parallel bars and training stairs, and a dedicated paediatric room."
                />
              </div>
              <div className="mx-auto w-full max-w-xs" data-reveal="image">
                <VideoCard video={tour} showText={false} />
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Values */}
      <Section>
        <Container>
          <SectionHeading eyebrow="Our values" title="Move better, recover stronger," titleLight="live healthier." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = valueIcons[index] ?? ShieldCheck;
              return (
                <div
                  key={value.title}
                  data-reveal
                  data-reveal-delay={String(index * 0.08)}
                  className="card-lift rounded-2xl border border-clinic-mint bg-white p-6"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-white">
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

      {/* Patient stories */}
      {publishedPatientStories.length ? (
        <Section>
          <Container>
            <SectionHeading eyebrow="Patient stories" title="Back to the life" titleLight="they know." />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {publishedPatientStories.map((story, index) => {
                const video = story.videoId ? getVideo(story.videoId) : undefined;
                return (
                  <article
                    key={story.title}
                    data-reveal
                    data-reveal-delay={String(index * 0.08)}
                    className="flex flex-col overflow-hidden rounded-2xl border border-clinic-mint bg-white"
                  >
                    {video ? (
                      <VideoCard video={video} showText={false} className="rounded-none border-0" />
                    ) : null}
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">The Gambia</p>
                      <h3 className="mt-2 text-xl font-bold leading-snug">{story.title}</h3>
                      <p className="mt-3 flex-1 leading-7 text-muted-foreground">{story.body}</p>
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
                    </div>
                  </article>
                );
              })}
            </div>
            <Button asChild variant="outline" className="mt-8" data-reveal>
              <Link href="/videos/">
                More videos
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </Container>
        </Section>
      ) : null}

      <QuotesBlock testimonials={testimonials} />

      {/* Team: hidden until members are added in content/story.ts */}
      {teamMembers.length ? (
        <Section>
          <Container>
            <SectionHeading eyebrow="Our team" title="The people behind" titleLight="your recovery." />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member) => (
                <li key={member.name} className="rounded-2xl border border-border p-5">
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
          <p className="mx-auto max-w-2xl text-center text-sm leading-7 text-muted-foreground" data-reveal>
            {ourStory.founderLine}
          </p>
        </Container>
      </Section>

      <BookBlock />
    </>
  );
}
