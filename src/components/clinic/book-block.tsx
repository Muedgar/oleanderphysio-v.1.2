import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { Mail, Phone } from "lucide-react";

import { clinics, type Clinic } from "../../../content";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { DecoBars } from "@/components/layout/deco-bars";

type BookBlockProps = {
  title?: string;
  description?: string;
  headingLevel?: "h1" | "h2";
  className?: string;
};

// The "Book an appointment" block: at the bottom of every page and on /book/.
export function BookBlock({
  title = "Book an appointment",
  description = "Call or WhatsApp the clinic nearest to you. The team will find you a time.",
  headingLevel = "h2",
  className,
}: BookBlockProps) {
  const Heading = headingLevel;

  return (
    <section
      id="book"
      className={cn("relative isolate scroll-mt-28 overflow-hidden bg-clinic-ink py-16 text-white md:py-24", className)}
      aria-labelledby="book-title"
    >
      <DecoBars tone="dark" />
      <Container>
        <div className="max-w-2xl" data-reveal>
          <p className="editorial-eyebrow text-clinic-aqua">Your path to recovery</p>
          <Heading id="book-title" className="editorial-title-inverse mt-4">
            {title}
          </Heading>
          <span className="title-bar bg-clinic-aqua" aria-hidden="true" />
          <p className="mt-5 text-base leading-8 text-white/78 md:text-lg">
            {description}
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {clinics.map((clinic, index) => (
            <div key={clinic.id} data-reveal data-reveal-delay={String(index * 0.1)}>
              <BookClinic clinic={clinic} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function BookClinic({ clinic }: { clinic: Clinic }) {
  return (
    <div className="h-full rounded-2xl bg-white/[0.06] p-5 border border-white/10 md:p-6">
      <h3 className="text-lg font-bold">{clinic.shortLabel}</h3>
      <p className="text-sm text-white/65">{clinic.city}</p>
      <div className="mt-5 grid gap-2.5">
        <a
          href={clinic.receptionHref}
          className="focus-ring flex min-h-12 items-center gap-3 rounded-full bg-primary px-5 font-semibold text-white transition-colors hover:bg-clinic-teal-dark"
        >
          <Phone className="size-5 shrink-0" aria-hidden="true" />
          <span>
            Call <span className="whitespace-nowrap">{clinic.receptionPhone}</span>
          </span>
        </a>
        {clinic.whatsappHref ? (
          <a
            href={clinic.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex min-h-12 items-center gap-3 rounded-full bg-white/10 px-5 font-semibold text-white border border-white/20 transition-colors hover:bg-white/15"
          >
            <FontAwesomeIcon icon={faWhatsapp} className="size-5 shrink-0" aria-hidden="true" />
            WhatsApp us
          </a>
        ) : null}
        <a
          href={`mailto:${clinic.email}`}
          className="focus-ring flex min-h-12 items-center gap-3 rounded-full px-5 text-sm text-white/80 border border-white/15 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Mail className="size-5 shrink-0" aria-hidden="true" />
          <span className="break-all">{clinic.email}</span>
        </a>
      </div>
    </div>
  );
}
