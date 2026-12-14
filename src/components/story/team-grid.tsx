import Image from "next/image";
import { MapPin } from "lucide-react";

import { getClinic, teamMembers } from "../../../content";

// The team, with the clinic(s) each person works in.
export function TeamGrid() {
  return (
    <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {teamMembers.map((member, index) => (
        <li key={member.name} data-reveal data-reveal-delay={String(index * 0.08)}>
          <figure className="card-lift overflow-hidden rounded-3xl border border-clinic-mint bg-white">
            <div className="relative aspect-[4/5] bg-clinic-ice">
              <Image
                src={member.photo}
                alt={`${member.name}, ${member.role}`}
                fill
                className="object-cover object-top"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            </div>
            <figcaption className="p-4 md:p-5">
              <p className="font-bold leading-snug md:text-lg">{member.name}</p>
              <p className="text-sm text-muted-foreground">{member.role}</p>
              <p className="mt-3 flex flex-wrap gap-1.5">
                {member.clinics.map((id) => (
                  <span
                    key={id}
                    className="inline-flex items-center gap-1 rounded-full bg-clinic-ice px-2.5 py-1 text-xs font-semibold text-primary"
                  >
                    <MapPin className="size-3" aria-hidden="true" />
                    {getClinic(id).shortLabel}
                  </span>
                ))}
              </p>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
