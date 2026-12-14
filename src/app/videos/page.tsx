import {
  videosPage,
} from "../../../content";
import { videoCategories, videosIn } from "../../../content/videos";
import { createPageMetadata } from "@/lib/seo";
import { BookBlock } from "@/components/clinic/book-block";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { VideoCard } from "@/components/video/video-card";

export const metadata = createPageMetadata("videos");

export default function Videos() {
  const groups = videoCategories
    .map((category) => ({ ...category, videos: videosIn(category.id) }))
    .filter((group) => group.videos.length);

  return (
    <>
      <PageHero
        eyebrow="Videos"
        title={videosPage.title}
        titleLight={videosPage.titleLight}
        description={videosPage.intro}
        image={videosPage.heroImage}
        imageAlt={videosPage.heroImageAlt}
      />

      <Section className="py-10 md:py-12">
        <Container>
          <nav aria-label="Video topics" className="flex flex-wrap gap-2">
            {groups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="focus-ring rounded-full border border-clinic-mint bg-clinic-ice px-4 py-2 text-sm font-semibold transition-colors hover:bg-primary hover:text-white"
              >
                {group.title} {group.light}
              </a>
            ))}
          </nav>
        </Container>
      </Section>

      {groups.map((group, groupIndex) => (
        <Section
          key={group.id}
          id={group.id}
          tone={groupIndex % 2 === 0 ? "default" : "muted"}
          className="scroll-mt-28"
        >
          <Container>
            <SectionHeading title={group.title} titleLight={group.light} description={group.intro} />
            <div
              className={
                group.id === "inside"
                  ? "mt-10 grid max-w-3xl gap-4"
                  : "mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
              }
            >
              {group.videos.map((video, index) => (
                <div key={video.id} data-reveal data-reveal-delay={String((index % 4) * 0.07)}>
                  <VideoCard
                    video={video}
                    shape={video.shape}
                  />
                </div>
              ))}
            </div>
          </Container>
        </Section>
      ))}

      <BookBlock />
    </>
  );
}
