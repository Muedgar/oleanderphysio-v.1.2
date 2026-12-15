import Image from "next/image";

import { imageAspect } from "../../../content";
import { Check, Clock } from "lucide-react";

import { occupationalHealth as oh } from "../../../content";
import { createPageMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { ContactBoth } from "@/components/clinic/contact-both";

export const metadata = createPageMetadata("occupationalHealth");

export default function OccupationalHealth() {

  return (
    <>
      <PageHero
        eyebrow="For employers"
        title={oh.title}
        titleLight={oh.titleLight}
        description={oh.intro}
        image={oh.heroImage}
        imageAlt={oh.heroImageAlt}
      />

      {/* How it works + pilot */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Start with an everyday task"
            title="Observe, train,"
            titleLight="then recheck."
            description="Pick one routine task. We observe it, train the staff who do it, then recheck it, so you see what changed."
          />
          <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-clinic-mint md:grid-cols-3">
            {oh.steps.map((step, index) => (
              <li
                key={step.title}
                data-reveal
                data-reveal-delay={String(index * 0.1)}
                className={index === 2 ? "bg-clinic-ink p-6 text-white" : index === 1 ? "bg-clinic-teal-dark p-6 text-white" : "bg-primary p-6 text-white"}
              >
                <span className="text-3xl font-extrabold text-clinic-aqua">0{index + 1}</span>
                <p className="mt-3 text-lg font-bold">{step.title}</p>
                <p className="text-white/80">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-6 grid gap-6 rounded-2xl bg-clinic-ink p-6 text-white md:grid-cols-[auto_1fr_auto] md:items-center md:p-8" data-reveal>
            <div>
              <span className="rounded-md bg-clinic-aqua px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-clinic-ink">
                Pilot
              </span>
              <p className="mt-3 text-2xl font-extrabold md:text-3xl">{oh.pilot.price}</p>
              <p className="text-sm text-white/65">{oh.pilot.note}</p>
            </div>
            <div>
              <p className="flex flex-wrap gap-x-5 gap-y-1 font-semibold text-clinic-aqua">
                {oh.pilot.facts.map((fact) => (
                  <span key={fact}>{fact}</span>
                ))}
              </p>
              <p className="mt-2 leading-7 text-white/80">{oh.pilot.body}</p>
            </div>
            <Button asChild size="lg" className="ring-offset-clinic-ink">
              <a href="#contact">Book a pilot</a>
            </Button>
          </div>
        </Container>
      </Section>

      {/* What we look at + photos */}
      <Section tone="muted">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="What we look at"
                title="The changes that"
                titleLight="protect staff most."
                description="How tools, layout and work demands affect your staff, from the most to the least effective fix."
              />
              <ol className="mt-8 space-y-2">
                {oh.controls.map((control, index) => (
                  <li key={control} data-reveal data-reveal-delay={String(index * 0.06)}>
                    <span
                      className="block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
                      style={{ width: `${100 - index * 13}%`, opacity: 1 - index * 0.12 }}
                    >
                      {control}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 flex flex-wrap gap-2" data-reveal>
                {oh.workplaces.map((place) => (
                  <span key={place} className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-primary ring-1 ring-clinic-mint">
                    {place}
                  </span>
                ))}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {oh.photos.map((photo, index) => (
                <figure key={photo.src} data-reveal="image" data-reveal-delay={String(index * 0.1)}>
                  <div className="relative overflow-hidden rounded-3xl shadow-soft" style={{ aspectRatio: String(imageAspect(photo.src)) }}>
                    <Image src={photo.src} alt={photo.caption} fill className="object-cover" sizes="(min-width: 1024px) 25vw, 50vw" />
                  </div>
                  <figcaption className="mt-2 text-sm italic text-muted-foreground">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <ul className="mt-10 grid gap-3 md:grid-cols-3">
            {oh.promises.map((promise) => (
              <li key={promise} className="flex items-center gap-3 rounded-2xl bg-clinic-ink p-4 font-semibold text-white" data-reveal>
                <Check className="size-5 shrink-0 text-clinic-aqua" aria-hidden="true" />
                {promise}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Packages */}
      <Section id="packages" className="scroll-mt-20">
        <Container>
          <SectionHeading eyebrow="Our packages" title="Choose your" titleLight="workplace package" description={oh.packagesNote} />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {oh.packages.map((pkg, index) => (
              <article
                key={pkg.number}
                data-reveal
                data-reveal-delay={String((index % 2) * 0.08)}
                className={`flex flex-col rounded-2xl bg-clinic-ink p-6 text-white ${pkg.number === 5 ? "md:col-span-2 bg-primary" : ""}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="rounded-md bg-clinic-aqua px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-clinic-ink">
                      Package {pkg.number} · {pkg.tag}
                    </span>
                    <h3 className="mt-3 text-xl font-bold leading-snug">{pkg.title}</h3>
                  </div>
                  <a
                    href="#contact"
                    className="shrink-0 rounded-full border border-clinic-aqua/40 px-3 py-1.5 text-xs font-bold text-clinic-aqua transition hover:bg-clinic-aqua hover:text-clinic-ink"
                  >
                    {pkg.price}
                  </a>
                </div>
                <ul className={`mt-5 flex-1 grid gap-2 ${pkg.number === 5 ? "md:grid-cols-2" : ""}`}>
                  {pkg.items.map((item) => (
                    <li key={item} className="flex gap-2 text-[15px] text-white/85">
                      <Check className="mt-0.5 size-4 shrink-0 text-clinic-aqua" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-sm text-white/70">
                  <Clock className="size-4" aria-hidden="true" />
                  Time on site: <span className="font-semibold text-white">{pkg.timeOnSite}</span>
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10" data-reveal>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Good to know</h3>
            <ul className="mt-4 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
              {oh.goodToKnow.map((line) => (
                <li key={line} className="flex gap-2.5 leading-7 text-muted-foreground">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section id="contact" tone="muted" className="scroll-mt-20">
        <Container>
          <SectionHeading
            eyebrow="Request a quote"
            title="Talk to the clinic"
            titleLight="nearest your workplace."
            description="Every package is available in The Gambia and Rwanda. Call, WhatsApp or email us, we reply fast."
          />
          <ContactBoth subject="Occupational health quote" className="mt-10" />
        </Container>
      </Section>
    </>
  );
}
