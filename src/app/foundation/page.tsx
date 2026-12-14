import Image from "next/image";
import { HandCoins, HandHeart, Handshake, Mail, Phone } from "lucide-react";

import {
  communityActivities,
  foundationPage,
  getClinic,
} from "../../../content";
import { getVideo } from "../../../content/videos";
import { createPageMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { VideoCard } from "@/components/video/video-card";
import { Button } from "@/components/ui/button";

export const metadata = createPageMetadata("foundation");

const wayIcons = {
  donate: HandCoins,
  partner: Handshake,
  help: HandHeart,
} as const;

export default function Foundation() {
  // Rwanda is Oleander's headquarters, so Foundation enquiries go there.
  const hq = getClinic("rwanda");

  return (
    <>
      <PageHero
        eyebrow="Rehabilitation for all"
        title={foundationPage.title}
        titleLight={foundationPage.titleLight}
        description={foundationPage.intro}
        image={foundationPage.heroImage}
        imageAlt={foundationPage.heroImageAlt}
      />

      <Section>
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <SectionHeading
                eyebrow="What we focus on"
                title="Care for people"
                titleLight="who need it most."
              />
              <div className="mt-10 grid gap-4">
                {foundationPage.focus.map((item, index) => (
                  <div
                    key={item.title}
                    data-reveal
                    data-reveal-delay={String(index * 0.08)}
                    className="rounded-2xl border border-clinic-mint bg-clinic-ice p-6"
                  >
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 leading-7 text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <figure data-reveal="image">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-soft">
                <Image
                  src="/images/clinic/paediatric-session.webp"
                  alt="Oleander Physio Clinic physiotherapist working with a young child"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-sm italic text-muted-foreground">
                Paediatric physiotherapy
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      {/* Get involved */}
      <section
        id="get-involved"
        className="scroll-mt-20 bg-clinic-ink py-20 text-white md:py-28"
      >
        <Container>
          <SectionHeading
            inverse
            eyebrow="Get involved"
            title="Help us reach"
            titleLight="more people."
            description="Every gift, partnership and pair of hands helps someone move again."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {foundationPage.ways.map((way, index) => {
              const Icon = wayIcons[way.id];
              return (
                <article
                  key={way.id}
                  id={way.id}
                  data-reveal
                  data-reveal-delay={String(index * 0.1)}
                  className="flex scroll-mt-24 flex-col rounded-2xl border border-white/10 bg-white/[0.06] p-6"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-clinic-aqua text-clinic-ink">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{way.title}</h3>
                  <p className="mt-2 flex-1 leading-7 text-white/75">
                    {way.body}
                  </p>
                  <Button asChild className="mt-6 ring-offset-clinic-ink">
                    <a
                      href={`mailto:${hq.email}?subject=${encodeURIComponent(way.subject)}`}
                    >
                      <Mail aria-hidden="true" />
                      {way.cta}
                    </a>
                  </Button>
                </article>
              );
            })}
          </div>
          <p
            className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-white/75"
            data-reveal
          >
            <Phone className="size-4" aria-hidden="true" />
            Prefer to talk? Call our management team on
            <a
              className="font-semibold text-white underline-offset-4 hover:underline"
              href={hq.managementHref}
            >
              {hq.managementPhone}
            </a>
            or email
            <a
              className="font-semibold text-white underline-offset-4 hover:underline"
              href={`mailto:${hq.email}`}
            >
              {hq.email}
            </a>
          </p>
        </Container>
      </section>

      {/* Community work */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Our work so far"
            title="In the"
            titleLight="community."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {communityActivities.map((activity, index) => {
              const video = activity.videoId
                ? getVideo(activity.videoId)
                : undefined;
              return (
                <article
                  key={activity.title}
                  data-reveal
                  data-reveal-delay={String(index * 0.08)}
                  className="card-lift flex flex-col overflow-hidden rounded-2xl border border-clinic-mint bg-white"
                >
                  {video ? (
                    <VideoCard
                      video={video}
                      shape="landscape"
                      showText={false}
                      className="rounded-none border-0"
                    />
                  ) : activity.image ? (
                    <div className="relative aspect-[4/3] bg-clinic-mint">
                      <Image
                        src={activity.image}
                        alt={activity.imageAlt ?? ""}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      />
                    </div>
                  ) : null}
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                      {activity.place}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold leading-snug">
                      {activity.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
                      {activity.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>
    </>
  );
}
