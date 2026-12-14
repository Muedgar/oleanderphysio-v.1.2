import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

import {
  clinicImages,
  conditions,
  getCondition,
} from "../../../../content";
import { getVideo } from "../../../../content/videos";
import { buildMetadata } from "@/lib/seo";
import { BookBlock } from "@/components/clinic/book-block";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { VideoCard } from "@/components/video/video-card";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return conditions.map((condition) => ({ slug: condition.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: Params) {
  const condition = getCondition(params.slug);
  if (!condition) return {};
  return buildMetadata({
    title: condition.searchTitle,
    description: `${condition.summary} Physiotherapy in Kigali, Rwanda and Bakau, The Gambia.`,
    path: `/conditions/${condition.slug}/`,
    image: clinicImages.treatmentSession,
    imageAlt: "Oleander Physio Clinic physiotherapist treating a patient",
  });
}

export default function ConditionPage({ params }: Params) {
  const condition = getCondition(params.slug);
  if (!condition) notFound();
  const video = condition.videoId ? getVideo(condition.videoId) : undefined;

  return (
    <>
      <PageHero
        eyebrow="Common problems"
        title={condition.title}
        description={condition.summary}
      />
      <Section className="py-12 md:py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            <article className="max-w-2xl" data-reveal>
              <h2 className="text-2xl font-bold">What it is</h2>
              {condition.whatItIs.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-[17px] leading-8 text-muted-foreground">
                  {paragraph}
                </p>
              ))}

              <h2 className="mt-10 text-2xl font-bold">Common signs</h2>
              <ul className="mt-4 grid gap-2">
                {condition.signs.map((sign) => (
                  <li key={sign} className="flex items-start gap-2.5 text-[17px] leading-7">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {sign}
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 text-2xl font-bold">How Oleander Physio Clinic helps</h2>
              <ul className="mt-4 grid gap-2">
                {condition.howWeHelp.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[17px] leading-7">
                    <CheckCircle2 className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex gap-3 rounded-lg border border-amber-300 bg-amber-50 p-5">
                <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-700" aria-hidden="true" />
                <p className="leading-7 text-amber-950">{condition.seeSoon}</p>
              </div>

              <p className="mt-8 text-sm font-semibold text-muted-foreground">Related services</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {condition.relatedServices.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="focus-ring rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
            </article>

            {video ? (
              <aside>
                <div className="mx-auto max-w-xs" data-reveal="image"><VideoCard video={video} /></div>
              </aside>
            ) : null}
          </div>
        </Container>
      </Section>
      <BookBlock />
    </>
  );
}
