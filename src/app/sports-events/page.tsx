import Image from "next/image";

import { imageAspect } from "../../../content";
import { CheckCircle2, Gift, Mail, ShieldAlert } from "lucide-react";

import { sportsEvents } from "../../../content";
import { createPageMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { ContactBoth } from "@/components/clinic/contact-both";

export const metadata = createPageMetadata("sportsEvents");

export default function SportsEvents() {

  return (
    <>
      <PageHero
        eyebrow="For clubs, teams and organisers"
        title={sportsEvents.title}
        titleLight={sportsEvents.titleLight}
        description={sportsEvents.intro}
        image={sportsEvents.heroImage}
        imageAlt={sportsEvents.heroImageAlt}
      />

      {/* Who it's for */}
      <Section>
        <Container>
          <SectionHeading eyebrow="Who we work with" title="Wherever people" titleLight="play and compete." />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sportsEvents.whoFor.map((item, index) => (
              <li
                key={item.title}
                data-reveal
                data-reveal-delay={String((index % 3) * 0.06)}
                className="rounded-2xl border border-clinic-mint bg-white p-5"
              >
                <p className="font-bold">{item.title}</p>
                <p className="mt-1 text-[15px] leading-6 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap gap-2" data-reveal>
            {sportsEvents.sports.map((sport) => (
              <span key={sport} className="rounded-full bg-clinic-ice px-3 py-1 text-sm font-semibold text-primary">
                {sport}
              </span>
            ))}
          </p>
        </Container>
      </Section>

      {/* Gallery */}
      <section className="pb-4">
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            {sportsEvents.gallery.map((photo, index) => (
              <figure key={photo.src} data-reveal="image" data-reveal-delay={String(index * 0.1)}>
                <div className="relative overflow-hidden rounded-3xl shadow-soft" style={{ aspectRatio: String(imageAspect(photo.src)) }}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 60vw, 100vw"
                  />
                </div>
                <figcaption className="mt-2 text-sm italic text-muted-foreground">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Before, during, after */}
      <section className="bg-clinic-ink py-20 text-white md:py-28">
        <Container>
          <SectionHeading inverse eyebrow="Event service" title="Before, during" titleLight="and after every event." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {sportsEvents.phases.map((phase, index) => (
              <div
                key={phase.title}
                data-reveal
                data-reveal-delay={String(index * 0.1)}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-6"
              >
                <span className="rounded-md bg-clinic-aqua px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-clinic-ink">
                  {phase.title}
                </span>
                <ul className="mt-5 space-y-3">
                  {phase.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-white/85">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-clinic-aqua" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 flex gap-2 text-sm text-white/65" data-reveal>
            <ShieldAlert className="size-4 shrink-0" aria-hidden="true" />
            {sportsEvents.safetyNote}
          </p>
        </Container>
      </section>

      {/* Bookings */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <SectionHeading
                eyebrow="Flexible bookings"
                title="Book exactly"
                titleLight="what each event needs."
                description="Every booking gets a written quote. Scope and fees are agreed before we confirm."
              />
              <ol className="mt-8 grid gap-3 sm:grid-cols-2">
                {sportsEvents.bookings.map((booking, index) => (
                  <li
                    key={booking.title}
                    data-reveal
                    data-reveal-delay={String((index % 2) * 0.08)}
                    className="flex gap-4 rounded-2xl border border-clinic-mint bg-clinic-ice p-5"
                  >
                    <span className="text-2xl font-extrabold text-primary">{index + 1}</span>
                    <span>
                      <span className="block font-bold">{booking.title}</span>
                      <span className="block text-[15px] leading-6 text-muted-foreground">{booking.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="space-y-5">
              <div className="rounded-2xl border border-clinic-mint p-6" data-reveal>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Quote on request</p>
                <p className="mt-2 font-bold">Each quote is based on:</p>
                <ul className="mt-3 space-y-2">
                  {sportsEvents.quoteFactors.map((factor) => (
                    <li key={factor} className="flex gap-2 text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                      {factor}
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-6">
                  <a href="#contact">
                    <Mail aria-hidden="true" />
                    Request a quote
                  </a>
                </Button>
              </div>
              <div className="rounded-2xl bg-primary p-6 text-white" data-reveal>
                <Gift className="size-7" aria-hidden="true" />
                <p className="mt-3 text-xl font-extrabold">{sportsEvents.freeSession.title}</p>
                <p className="mt-2 leading-7 text-white/90">{sportsEvents.freeSession.body}</p>
                <Button asChild variant="secondary" className="mt-5 bg-white text-primary ring-offset-primary hover:bg-clinic-mint">
                  <a href="#contact">Book the free session</a>
                </Button>
              </div>
            </div>
          </div>
          <p className="mt-12 max-w-3xl text-lg leading-8 text-foreground" data-reveal>
            {sportsEvents.experience}
          </p>
        </Container>
      </Section>

      <Section id="contact" tone="muted" className="scroll-mt-20">
        <Container>
          <SectionHeading
            eyebrow="Request a quote"
            title="Plan your event"
            titleLight="with the nearest clinic."
            description="Event cover is available in The Gambia and Rwanda. Call, WhatsApp or email us."
          />
          <ContactBoth subject="Sports and event physiotherapy" className="mt-10" />
        </Container>
      </Section>
    </>
  );
}
