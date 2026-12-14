import {
  clinics,
  clinicsPage,
} from "../../../content";
import { getVideo } from "../../../content/videos";
import { createPageMetadata } from "@/lib/seo";
import { BookBlock } from "@/components/clinic/book-block";
import { ClinicCard } from "@/components/clinic/clinic-card";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { VideoCard } from "@/components/video/video-card";
import { TeamGrid } from "@/components/story/team-grid";

export const metadata = createPageMetadata("clinics");

export default function OurClinics() {
  const tour = getVideo("clinic-tour-rwanda");
  return (
    <>
      <PageHero
        eyebrow="The Gambia · Rwanda"
        title={clinicsPage.title}
        titleLight={clinicsPage.titleLight}
        description={clinicsPage.intro}
        image={clinicsPage.heroImage}
        imageAlt={clinicsPage.heroImageAlt}
      />
      <Section className="py-12 md:py-16">
        <Container>
          <div className="grid items-start gap-6 md:grid-cols-2">
            {clinics.map((clinic, index) => (
              <div key={clinic.id} data-reveal data-reveal-delay={String(index * 0.1)}>
                <ClinicCard clinic={clinic} />
              </div>
            ))}
          </div>
          <div className="mt-16">
            <SectionHeading eyebrow="Our team" title="Who you will" titleLight="meet." />
            <div className="mt-8">
              <TeamGrid />
            </div>
          </div>
          {tour ? (
            <div className="mt-14 grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <SectionHeading
                eyebrow="Video tour"
                title="Inside our"
                titleLight="Kigali clinic"
                description={tour.description}
              />
              <div className="mx-auto w-full max-w-xs" data-reveal="image">
                <VideoCard video={tour} showText={false} />
              </div>
            </div>
          ) : null}
        </Container>
      </Section>
      <BookBlock />
    </>
  );
}
