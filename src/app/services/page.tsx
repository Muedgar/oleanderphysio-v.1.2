import { CheckCircle2, ChevronDown } from "lucide-react";

import { clinics, servicesPage, type Service } from "../../../content";
import { createPageMetadata } from "@/lib/seo";
import { BookBlock } from "@/components/clinic/book-block";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ServiceIcon } from "@/components/services/service-icon";
import { OpenHashDetails } from "@/components/services/open-hash-details";
import { Button } from "@/components/ui/button";

export const metadata = createPageMetadata("services");

const serviceBySlug = new Map(
  servicesPage.services.map((service) => [service.slug, service]),
);

function isService(service: Service | undefined): service is Service {
  return Boolean(service);
}

export default function Services() {
  return (
    <>
      <OpenHashDetails />
      <PageHero
        eyebrow="One standard of care at every clinic"
        title={servicesPage.title}
        titleLight={servicesPage.titleLight}
        description={servicesPage.intro}
        image={servicesPage.heroImage}
        imageAlt={servicesPage.heroImageAlt}
      />

      <Section className="py-12 md:py-16">
        <Container>
          <nav aria-label="Pathways" className="flex flex-wrap gap-2">
            {servicesPage.groups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="focus-ring rounded-full border border-clinic-mint bg-clinic-ice px-4 py-2 text-sm font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {group.title}
              </a>
            ))}
            <a
              href="#for-employers"
              className="focus-ring rounded-full border border-clinic-mint bg-clinic-ice px-4 py-2 text-sm font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              For employers
            </a>
          </nav>

          <div className="mt-12 grid gap-16">
            {servicesPage.groups.map((group) => {
              const groupServices = group.serviceSlugs
                .map((slug) => serviceBySlug.get(slug))
                .filter(isService);

              return (
                <section
                  key={group.id}
                  id={group.id}
                  className="scroll-mt-36"
                  aria-labelledby={`${group.id}-title`}
                >
                  <div className="max-w-3xl" data-reveal>
                    <p className="editorial-eyebrow">{group.eyebrow}</p>
                    <h2
                      id={`${group.id}-title`}
                      className="mt-4 font-display text-3xl font-semibold leading-tight md:text-4xl"
                    >
                      {group.title}
                    </h2>
                    <p className="mt-3 text-base leading-7 text-muted-foreground md:text-lg">
                      {group.description}
                    </p>
                  </div>

                  <div className="mt-6 grid gap-3 md:grid-cols-2">
                    {groupServices.map((service, index) => (
                      <details
                        data-reveal
                        data-reveal-delay={String((index % 2) * 0.08)}
                        key={service.slug}
                        id={service.slug}
                        className="group scroll-mt-36 rounded-2xl border border-clinic-mint bg-white transition-shadow open:shadow-soft"
                      >
                        <summary className="focus-ring flex cursor-pointer list-none items-start gap-4 rounded-lg p-5 [&::-webkit-details-marker]:hidden">
                          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                            <ServiceIcon slug={service.slug} className="size-5" />
                          </span>
                          <span className="flex-1">
                            <span className="block text-lg font-bold">{service.title}</span>
                            <span className="mt-1 block text-[15px] leading-6 text-muted-foreground">
                              {service.oneLine}
                            </span>
                          </span>
                          <ChevronDown
                            className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                            aria-hidden="true"
                          />
                        </summary>
                        <div className="space-y-4 border-t border-border px-5 pb-5 pt-4">
                          <p className="font-medium leading-7 text-foreground">{service.summary}</p>
                          {service.description.map((paragraph) => (
                            <p key={paragraph} className="leading-7 text-muted-foreground">
                              {paragraph}
                            </p>
                          ))}
                          {service.examples?.length ? (
                            <div>
                              <h3 className="text-sm font-extrabold uppercase text-foreground">
                                Often supports
                              </h3>
                              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                                {service.examples.map((example) => (
                                  <li
                                    key={example}
                                    className="flex items-start gap-2 text-[15px] text-muted-foreground"
                                  >
                                    <CheckCircle2
                                      className="mt-0.5 size-4 shrink-0 text-primary"
                                      aria-hidden="true"
                                    />
                                    {example}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : null}
                          {service.slug === "occupational-health-ergonomics" ? (
                            <a
                              href="#for-employers"
                              className="inline-flex text-sm font-semibold text-primary hover:underline"
                            >
                              Workplace health packages for employers
                            </a>
                          ) : null}
                        </div>
                      </details>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section tone="muted" id="for-employers" className="scroll-mt-36">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Occupational health and ergonomics"
                title={servicesPage.employers.title}
                titleLight={servicesPage.employers.titleLight}
                description={servicesPage.employers.body}
              />
              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                {clinics.map((clinic) => (
                  <Button key={clinic.id} asChild variant="outline">
                    <a
                      href={`mailto:${clinic.email}?subject=${encodeURIComponent("Workplace health for our staff")}`}
                    >
                      Ask the {clinic.shortLabel} team
                    </a>
                  </Button>
                ))}
              </div>
            </div>
            <ul className="grid gap-3">
              {servicesPage.employers.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-lg border border-border bg-background p-4 font-semibold"
                >
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <BookBlock />
    </>
  );
}
