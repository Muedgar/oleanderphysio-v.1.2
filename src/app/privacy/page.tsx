import type { Metadata } from "next";

import { clinics } from "../../../content";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Oleander Physio Clinic handles the information you share with us through this website.",
  alternates: { canonical: "/privacy/" },
};

// DRAFT for the clinic to review.
export default function Privacy() {
  return (
    <Section className="py-14 md:py-20">
      <Container>
        <article className="mx-auto max-w-2xl space-y-5 text-[17px] leading-8 text-muted-foreground">
          <p className="editorial-eyebrow">Privacy</p>
          <h1 className="text-4xl font-extrabold text-foreground md:text-5xl">Privacy notice</h1>
          <span className="title-bar" aria-hidden="true" />
          <p>
            This notice explains how Oleander Physio Clinic handles information you share with us through this
            website.
          </p>
          <h2 className="pt-4 text-xl font-bold text-foreground">What this website collects</h2>
          <p>
            The website does not store your messages. When you use the quick message form, your own email or
            WhatsApp app opens with the message addressed to the clinic you chose. The message only reaches us
            when you send it from your app.
          </p>
          <h2 className="pt-4 text-xl font-bold text-foreground">How we use your message</h2>
          <p>
            We use what you send us only to reply, book appointments and provide your care. We do not sell or share
            it for marketing. Please do not send detailed medical records by email or WhatsApp; bring them to your
            appointment instead.
          </p>
          <h2 className="pt-4 text-xl font-bold text-foreground">Your clinical records</h2>
          <p>
            Records from your care are kept confidential at the clinic, in line with the laws of the country where you
            are treated.
          </p>
          <h2 className="pt-4 text-xl font-bold text-foreground">Photos and stories</h2>
          <p>
            We only publish photos, videos or stories of patients with their written consent, and a parent&apos;s or
            guardian&apos;s consent for children. To have something removed, contact us.
          </p>
          <h2 className="pt-4 text-xl font-bold text-foreground">Maps and videos</h2>
          <p>
            Clinic maps are provided by Google Maps and some videos by YouTube. These services may set their own
            cookies when you use them.
          </p>
          <h2 className="pt-4 text-xl font-bold text-foreground">Contact</h2>
          <ul className="space-y-1">
            {clinics.map((clinic) => (
              <li key={clinic.id}>
                {clinic.shortLabel}:{" "}
                <a className="font-semibold text-primary hover:underline" href={`mailto:${clinic.email}`}>
                  {clinic.email}
                </a>
              </li>
            ))}
          </ul>
        </article>
      </Container>
    </Section>
  );
}
