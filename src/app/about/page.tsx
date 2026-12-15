import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, HeartPulse, ShieldCheck, Users } from "lucide-react";

import {
  aboutPage,
  founderNote,
  ourStory,
  publishedPatientStories,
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
import { TeamGrid } from "@/components/story/team-grid";
import { VideoCard } from "@/components/video/video-card";
import { Button } from "@/components/ui/button";

export const metadata = createPageMetadata("about");

const valueIcons = [ShieldCheck, Users, HeartPulse] as const;

export default function About() {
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
                eyebrow="Our story"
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

          {/* Founder note, kept here in the story rather than on the home page */}
          <figure
            className="mt-14 grid items-center gap-6 rounded-3xl border border-clinic-mint bg-clinic-ice p-6 md:grid-cols-[auto_1fr] md:gap-10 md:p-10"
            data-reveal
          >
            <div className="relative mx-auto size-32 overflow-hidden rounded-full border-4 border-white shadow-soft md:size-40">
              <Image
                src={founderNote.photo}
                alt={`${founderNote.name}, ${founderNote.role}`}
                fill
                className="object-cover object-top"
                sizes="10rem"
              />
            </div>
            <div>
              <p className="editorial-eyebrow">{founderNote.heading} {founderNote.headingLight}</p>
              <blockquote className="mt-4 space-y-3 text-lg leading-8 text-foreground/85">
                {founderNote.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </blockquote>
              <figcaption className="mt-5">
                <span className="block font-bold">{founderNote.name}</span>
                <span className="block text-sm text-primary">{founderNote.role}</span>
              </figcaption>
            </div>
          </figure>
        </Container>
      </Section>

      {/* Values */}
      <Section tone="muted">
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

      {/* Team: shown only on this page */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Our team"
            title="The people behind"
            titleLight="your recovery."
          />
          <div className="mt-10">
            <TeamGrid />
          </div>
        </Container>
      </Section>

      {/* Patient stories */}
      {publishedPatientStories.length ? (
        <Section tone="muted">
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

      <BookBlock />
    </>
  );
}
