import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, HandHeart } from "lucide-react";

import {
  clinics,
  featuredTestimonial,
  foundationPage,
  founderNote,
  homePage,
  services,
} from "../../content";
import { videosIn } from "../../content/videos";
import { ClinicFeature } from "@/components/clinic/clinic-feature";
import { QuickEnquiry } from "@/components/clinic/quick-enquiry";
import { ImmersiveHero } from "@/components/layout/immersive-hero";
import { Container } from "@/components/layout/container";
import { DecoBars } from "@/components/layout/deco-bars";
import { AfricaMap } from "@/components/story/africa-map";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ServiceIcon } from "@/components/services/service-icon";
import { StatTiles } from "@/components/story/stat-tiles";
import { VideoCard } from "@/components/video/video-card";
import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("home");

// The eight core services shown on the home page; the rest are on /services/.
const coreSlugs = [
  "sports-physiotherapy",
  "orthopaedic-physiotherapy",
  "neurological-physiotherapy",
  "paediatric-physiotherapy",
  "womens-health-physiotherapy",
  "geriatric-physiotherapy",
  "cardiorespiratory-physiotherapy",
  "occupational-health-ergonomics",
];

export default function Home() {
  const core = coreSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is (typeof services)[number] => Boolean(service));
  const videos = [...videosIn("stories"), ...videosIn("tips")].slice(0, 3);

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
          label: "Partner with us",
          href: "/foundation/",
          icon: <ArrowRight aria-hidden="true" />,
        }}
      />

      {/* 1. Mission card, with the map and counters */}
      <section className="relative z-10 -mt-16 pb-16 md:-mt-24 md:pb-24">
        <Container>
          <div
            className="relative isolate grid gap-10 overflow-hidden rounded-[2rem] bg-clinic-ink p-6 text-white shadow-soft md:grid-cols-[1.15fr_0.85fr] md:items-center md:p-12"
            data-reveal="pop"
          >
            <DecoBars tone="dark" />
            <div>
              <p className="editorial-eyebrow text-clinic-aqua">Our mission</p>
              <p className="mt-4 text-4xl font-extrabold leading-[1.05] md:text-6xl">
                Rehabilitation
                <span className="block font-normal text-clinic-aqua">for All.</span>
              </p>
              <span className="title-bar bg-clinic-aqua" aria-hidden="true" />
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">{homePage.mission}</p>
              <p className="mt-3 max-w-xl leading-7 text-white/65">{homePage.missionLight}</p>
              <StatTiles inverse className="mt-8 max-w-lg" />
            </div>
            <div data-reveal="image" data-reveal-delay="0.15">
              <AfricaMap inverse className="mx-auto w-full max-w-sm md:max-w-md" />
            </div>
          </div>
        </Container>
      </section>

      {/* Partner with us: up front for investors, donors, partners and helpers */}
      <Section className="pt-0 md:pt-0">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Partner with us"
              title="Help us bring rehabilitation"
              titleLight="to more of Africa."
            />
            <Button asChild size="lg" data-reveal>
              <Link href="/foundation/">
                <HandHeart aria-hidden="true" />
                Partner with us
              </Link>
            </Button>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {foundationPage.ways.map((way, index) => (
              <li key={way.id} data-reveal="pop" data-reveal-delay={String(index * 0.08)}>
                <Link
                  href={`/foundation/#${way.id}`}
                  className="focus-ring card-lift group flex h-full flex-col rounded-2xl border border-clinic-mint bg-clinic-ice p-5"
                >
                  <span className="text-lg font-extrabold text-foreground">{way.title}</span>
                  <span className="mt-1 flex-1 text-sm leading-6 text-muted-foreground">{way.short}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Learn more
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Founder note */}
      <Section tone="muted">
        <Container>
          <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-clinic-ink text-white md:grid-cols-[0.75fr_1.25fr]">
            <div className="relative aspect-[4/5] md:h-full md:min-h-[28rem]" data-reveal="image">
              <Image
                src={founderNote.photo}
                alt={`${founderNote.name}, ${founderNote.role}`}
                fill
                className="object-cover object-top"
                sizes="(min-width: 768px) 35vw, 100vw"
              />
            </div>
            <div className="p-6 pb-10 md:p-10" data-reveal>
              <p className="editorial-eyebrow text-clinic-aqua">Welcome</p>
              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                {founderNote.heading}
                <span className="title-light">{founderNote.headingLight}</span>
              </h2>
              <span className="title-bar bg-clinic-aqua" aria-hidden="true" />
              <div className="mt-6 space-y-4 text-lg leading-8 text-white/85">
                {founderNote.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-6 font-bold">{founderNote.name}</p>
              <p className="text-sm text-clinic-aqua">{founderNote.role}</p>
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. What we treat */}
      <Section tone="muted">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="What we treat" title="Specialist care," titleLight="one standard everywhere." />
            <Button asChild variant="outline" data-reveal>
              <Link href="/services/">
                All services
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {core.map((service, index) => (
              <li key={service.slug} data-reveal data-reveal-delay={String((index % 4) * 0.06)}>
                <Link
                  href={`/services/#${service.slug}`}
                  className="focus-ring card-lift flex h-full flex-col rounded-2xl border border-clinic-mint bg-white p-5"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-white">
                    <ServiceIcon slug={service.slug} className="size-5" />
                  </span>
                  <span className="mt-4 font-bold leading-snug">{service.shortTitle}</span>
                  <span className="mt-1 text-sm leading-6 text-muted-foreground">{service.oneLine}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 3. Clinics: this is also the booking block on the home page */}
      <Section id="clinics" className="scroll-mt-20">
        <Container>
          <SectionHeading
            eyebrow="Our clinics"
            title="Two countries today."
            titleLight="Across Africa tomorrow."
            description="Call or WhatsApp the clinic nearest to you."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {clinics.map((clinic, index) => (
              <div key={clinic.id} data-reveal="image" data-reveal-delay={String(index * 0.1)}>
                <ClinicFeature clinic={clinic} />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* For teams and employers */}
      <Section tone="muted">
        <Container>
          <SectionHeading eyebrow="For teams and employers" title="Care that comes" titleLight="to you." />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {[
              {
                href: "/sports-events/",
                title: "Sports and event physiotherapy",
                body: "For clubs, teams, universities, arenas and tournaments. Booked event by event, with a free injury-prevention session to start.",
              },
              {
                href: "/occupational-health/",
                title: "Occupational health and ergonomics",
                body: "Fewer injuries, fewer sick days, safer work. Start with a pilot, then choose from five clear packages.",
              },
            ].map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                data-reveal
                data-reveal-delay={String(index * 0.1)}
                className="focus-ring card-lift group rounded-2xl border border-clinic-mint bg-white p-7"
              >
                <p className="text-2xl font-extrabold">{item.title}</p>
                <p className="mt-2 text-muted-foreground">{item.body}</p>
                <span className="mt-5 inline-flex items-center gap-1 font-semibold text-primary">
                  Learn more
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. Stories and videos */}
      <section className="bg-clinic-ink py-20 text-white md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <SectionHeading inverse eyebrow="Your path to recovery" title="Real recoveries," titleLight="real people." />
              <figure className="mt-8" data-reveal>
                <blockquote className="text-xl font-medium italic leading-9 text-white/90">
                  “{featuredTestimonial.quote}”
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-clinic-aqua">
                  {featuredTestimonial.credit}
                </figcaption>
              </figure>
              <Button
                asChild
                variant="secondary"
                className="mt-8 border border-white/20 bg-white/10 text-white ring-offset-clinic-ink hover:bg-white hover:text-clinic-ink"
                data-reveal
              >
                <Link href="/videos/">
                  Watch more videos
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {videos.map((video, index) => (
                <div key={video.id} data-reveal data-reveal-delay={String(index * 0.08)}>
                  <VideoCard video={video} showText={false} shape="portrait" className="border-0" />
                  <p className="mt-2 text-sm font-semibold leading-snug text-white/85">{video.title}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Quick enquiry */}
      <Section id="enquiry" tone="muted" className="scroll-mt-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <SectionHeading
              eyebrow="Questions?"
              title="Send us"
              titleLight="a quick message."
              description="Ask about an appointment, insurance, events, workplace health or the Foundation. Choose your clinic and send it by email or WhatsApp."
            />
            <div className="rounded-3xl bg-white p-5 shadow-soft md:p-8" data-reveal>
              <QuickEnquiry />
            </div>
          </div>
        </Container>
      </Section>

    </>
  );
}
