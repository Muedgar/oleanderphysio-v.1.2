import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { Mail, Phone } from "lucide-react";

import { clinics } from "../../../content";
import { cn } from "@/lib/utils";

// Contacts for both clinics, side by side. Every service is offered in both countries.
export function ContactBoth({
  subject,
  inverse = false,
  className,
}: {
  subject: string;
  inverse?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2", className)}>
      {clinics.map((clinic, index) => {
        const wa = clinic.whatsappHref?.split("?")[0];
        return (
          <div
            key={clinic.id}
            data-reveal
            data-reveal-delay={String(index * 0.1)}
            className={cn(
              "rounded-2xl p-5",
              inverse ? "border border-white/10 bg-white/[0.06] text-white" : "border border-clinic-mint bg-white",
            )}
          >
            <p className="text-lg font-bold">{clinic.shortLabel}</p>
            <p className={cn("text-sm", inverse ? "text-white/65" : "text-muted-foreground")}>{clinic.city}</p>
            <div className="mt-4 grid gap-2">
              <a
                href={clinic.managementHref}
                className="focus-ring inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                <Phone className="size-4" aria-hidden="true" />
                {clinic.managementPhone}
              </a>
              {wa ? (
                <a
                  href={`${wa}?text=${encodeURIComponent(`Hello Oleander Physio Clinic, ${subject.toLowerCase()}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex h-11 items-center gap-2 rounded-full bg-[#1f9d55] px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  <FontAwesomeIcon icon={faWhatsapp} className="size-4" aria-hidden="true" />
                  WhatsApp
                </a>
              ) : null}
              <a
                href={`mailto:${clinic.email}?subject=${encodeURIComponent(subject)}`}
                className={cn(
                  "focus-ring inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition",
                  inverse ? "border border-white/20 text-white hover:bg-white/10" : "border border-clinic-mint hover:bg-clinic-ice",
                )}
              >
                <Mail className="size-4" aria-hidden="true" />
                <span className="truncate">{clinic.email}</span>
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
