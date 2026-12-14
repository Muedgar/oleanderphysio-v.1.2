import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";

import type { Clinic } from "../../../content";
import { InsuranceLogos } from "./insurance-logos";

// Large photo card for a clinic, with one-tap call and WhatsApp.
export function ClinicFeature({ clinic }: { clinic: Clinic }) {
  return (
    <article className="group relative isolate flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-3xl bg-clinic-ink text-white shadow-soft">
      <Image
        src={clinic.photo}
        alt={clinic.photoAlt}
        fill
        className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105"
        sizes="(min-width: 768px) 50vw, 100vw"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-clinic-ink via-clinic-ink/70 to-clinic-ink/5" />
      <div className="p-6 md:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-clinic-aqua">
          Since {clinic.since}
        </p>
        <h3 className="mt-2 text-3xl font-extrabold">{clinic.shortLabel}</h3>
        <p className="mt-2 flex items-start gap-2 text-white/85">
          <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
          {clinic.addressLines[0]}
        </p>
        <p className="mt-1 flex items-start gap-2 text-sm text-white/70">
          <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {clinic.hours.map((h) => `${h.days.replace("Monday to Friday", "Mon–Fri").replace("Saturday", "Sat")} ${h.time}`).join(" · ")}
        </p>
        {clinic.insuranceLogos?.length ? (
          <div className="mt-4 flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Insurance</span>
            <InsuranceLogos clinic={clinic} className="[&_li]:h-11 [&_li]:w-14 [&_li]:p-1.5" />
          </div>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href={clinic.receptionHref}
            className="focus-ring inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-clinic-ink ring-offset-clinic-ink transition hover:-translate-y-0.5"
          >
            <Phone className="size-4" aria-hidden="true" />
            {clinic.receptionPhone}
          </a>
          {clinic.whatsappHref ? (
            <a
              href={clinic.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex h-11 items-center gap-2 rounded-full bg-[#1f9d55] px-5 text-sm font-semibold text-white ring-offset-clinic-ink transition hover:-translate-y-0.5"
            >
              <FontAwesomeIcon icon={faWhatsapp} className="size-4" aria-hidden="true" />
              WhatsApp
            </a>
          ) : null}
          <Link
            href={`/our-clinics/#${clinic.id}`}
            className="focus-ring inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-white/90 ring-offset-clinic-ink hover:text-white"
          >
            Map and details
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
