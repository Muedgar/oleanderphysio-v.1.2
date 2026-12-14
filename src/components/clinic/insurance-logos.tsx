import Image from "next/image";

import type { Clinic } from "../../../content";
import { cn } from "@/lib/utils";

// Logos of the insurers a clinic accepts, with their names for screen readers.
export function InsuranceLogos({ clinic, className }: { clinic: Clinic; className?: string }) {
  if (!clinic.insuranceLogos?.length) return null;
  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)} aria-label="Insurance accepted">
      {clinic.insuranceLogos.map((logo) => (
        <li
          key={logo.name}
          className="flex h-16 w-24 items-center justify-center rounded-xl bg-white p-2 ring-1 ring-clinic-mint"
          title={logo.name}
        >
          <Image src={logo.src} alt={logo.name} width={80} height={56} className="h-full w-auto object-contain" />
        </li>
      ))}
    </ul>
  );
}
