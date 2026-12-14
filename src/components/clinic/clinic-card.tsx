import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import {
  Clock,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";

import { brandAssets, type Clinic } from "../../../content";
import { Button } from "@/components/ui/button";

// Built from one template so a new clinic only needs a new entry in content/clinics.ts.
export function ClinicCard({ clinic }: { clinic: Clinic }) {
  return (
    <article
      id={clinic.id}
      className="flex h-full scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-clinic-mint bg-white shadow-sm"
      aria-labelledby={`${clinic.id}-title`}
    >
      <div className="relative aspect-[16/9] bg-muted">
        {clinic.photo ? (
          <Image
            src={clinic.photo}
            alt={clinic.photoAlt}
            fill
            className="editorial-image"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-secondary">
            <Image
              src={brandAssets.logo}
              alt={clinic.photoAlt}
              width={258}
              height={90}
              className="h-20 w-auto"
            />
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-clinic-ink">
          Open since {clinic.since}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-7">
        <h2 id={`${clinic.id}-title`} className="text-3xl font-extrabold">
          {clinic.shortLabel}
        </h2>
        <p className="font-semibold text-primary">{clinic.city}</p>

        <dl className="mt-6 grid gap-4 text-[15px] leading-6">
          <Detail icon={MapPin} label="Address">
            {clinic.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </Detail>
          <Detail icon={Phone} label="Phone">
            <a className="block hover:text-primary" href={clinic.receptionHref}>
              Reception: {clinic.receptionPhone}
            </a>
            <a className="block hover:text-primary" href={clinic.managementHref}>
              Management and partnerships: {clinic.managementPhone}
            </a>
          </Detail>
          <Detail icon={Mail} label="Email">
            <a className="break-all hover:text-primary" href={`mailto:${clinic.email}`}>
              {clinic.email}
            </a>
          </Detail>
          <Detail icon={Clock} label="Opening hours">
            {clinic.hours.map((h) => (
              <span key={h.days} className="block">
                {h.days}: {h.time}
              </span>
            ))}
          </Detail>
          {clinic.insuranceAccepted.length ? (
            <Detail icon={ShieldCheck} label="Insurance accepted">
              {clinic.insuranceAccepted.join(", ")}
            </Detail>
          ) : null}
          {clinic.partners.length ? (
            <Detail icon={Users} label="We work with">
              {clinic.partners.join(", ")}
            </Detail>
          ) : null}
          {clinic.communityWork.length ? (
            <Detail icon={HeartHandshake} label="In the community">
              {clinic.communityWork.join(". ")}.
            </Detail>
          ) : null}
        </dl>

        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <iframe
            title={`Map of ${clinic.name}`}
            src={clinic.mapEmbedUrl}
            className="h-56 w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          <Button asChild>
            <a href={clinic.receptionHref}>
              <Phone aria-hidden="true" />
              Book at this clinic
            </a>
          </Button>
          {clinic.whatsappHref ? (
            <Button asChild variant="outline">
              <a href={clinic.whatsappHref} target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
                WhatsApp
              </a>
            </Button>
          ) : null}
          <Button asChild variant="outline">
            <a href={clinic.reviewUrl} target="_blank" rel="noopener noreferrer">
              <Star aria-hidden="true" />
              Review us on Google
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}

function Detail({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof MapPin;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[1.25rem_1fr] gap-3">
      <Icon className="mt-0.5 size-5 text-primary" aria-hidden="true" />
      <div>
        <dt className="text-xs font-bold uppercase text-muted-foreground">{label}</dt>
        <dd className="mt-0.5 text-foreground">{children}</dd>
      </div>
    </div>
  );
}

// Compact version for the footer of every page.
export function ClinicCompact({ clinic }: { clinic: Clinic }) {
  return (
    <div className="text-sm leading-6 text-white/75">
      <p className="font-bold text-white">
        {clinic.shortLabel} <span className="font-normal text-white/60">· {clinic.city}</span>
      </p>
      <p>{clinic.addressLines[0]}</p>
      <p>
        <a className="hover:text-white" href={clinic.receptionHref}>
          {clinic.receptionPhone}
        </a>
        {" · "}
        <a className="break-all hover:text-white" href={`mailto:${clinic.email}`}>
          {clinic.email}
        </a>
      </p>
      <p>
        {clinic.hours.map((h) => `${h.days.replace("Monday to Friday", "Mon–Fri").replace("Saturday", "Sat")} ${h.time}`).join(" · ")}
      </p>
      {clinic.insuranceAccepted.length ? (
        <p>Insurance: {clinic.insuranceAccepted.join(", ")}</p>
      ) : null}
      <a
        href={clinic.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 inline-flex font-semibold text-primary hover:text-white"
      >
        Open in Google Maps
      </a>
    </div>
  );
}
