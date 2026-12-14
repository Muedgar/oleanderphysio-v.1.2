import { clinicImages, clinics, clinicsPage } from "../../../content";
import { createPageMetadata } from "@/lib/seo";
import { BookBlock } from "@/components/clinic/book-block";
import { ClinicCard } from "@/components/clinic/clinic-card";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";

export const metadata = createPageMetadata("clinics");

export default function OurClinics() {
  return (
    <>
      <PageHero
        eyebrow="The Gambia · Rwanda"
        title={clinicsPage.title}
        description={clinicsPage.intro}
        image={clinicImages.hallwayTwo}
        imageAlt=""
      />
      <Section className="py-12 md:py-16">
        <Container>
          <div className="grid items-start gap-6 md:grid-cols-2">
            {clinics.map((clinic) => (
              <ClinicCard key={clinic.id} clinic={clinic} />
            ))}
          </div>
        </Container>
      </Section>
      <BookBlock />
    </>
  );
}
