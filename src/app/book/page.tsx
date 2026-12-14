import { ChevronDown } from "lucide-react";

import {
  accessibleCareLine,
  commonQuestions,
  firstVisitSteps,
} from "../../../content";
import { createPageMetadata } from "@/lib/seo";
import { BookBlock } from "@/components/clinic/book-block";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";

export const metadata = createPageMetadata("book");

export default function Book() {
  return (
    <>
      <BookBlock
        headingLevel="h1"
        description="Call or WhatsApp your nearest clinic. No forms: the team will find you a time and answer your questions."
      />

      <Section className="py-10 md:py-12">
        <Container>
          <p className="mx-auto max-w-2xl text-center text-lg leading-8 text-foreground">
            {accessibleCareLine}
          </p>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <SectionHeading eyebrow="Your first visit" title="What to" titleLight="expect." />
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {firstVisitSteps.map((step, index) => (
              <li
                key={step.title}
                data-reveal
                data-reveal-delay={String(index * 0.1)}
                className="rounded-2xl border border-clinic-mint bg-white p-6"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-primary font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="Common questions" title="Before" titleLight="you book." />
          <div className="mt-8 grid max-w-3xl gap-3">
            {commonQuestions.map((item) => (
              <details key={item.question} data-reveal className="group rounded-2xl border border-clinic-mint bg-white">
                <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg p-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown
                    className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-5 pb-5 leading-7 text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
