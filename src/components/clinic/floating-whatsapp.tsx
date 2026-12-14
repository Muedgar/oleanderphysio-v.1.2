"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { Phone } from "lucide-react";

import { useClinic } from "./clinic-context";

// Shown on phones only. Uses the clinic chosen in the country switch; falls
// back to a call button while a clinic has no confirmed WhatsApp number.
export function FloatingWhatsApp() {
  const { clinic } = useClinic();
  const whatsapp = clinic.whatsappHref;

  return (
    <a
      href={whatsapp ?? clinic.receptionHref}
      {...(whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={
        whatsapp
          ? `WhatsApp the ${clinic.shortLabel} clinic`
          : `Call the ${clinic.shortLabel} clinic`
      }
      className={`focus-ring fixed bottom-4 right-4 z-50 flex size-14 items-center justify-center rounded-full text-white shadow-soft md:hidden ${whatsapp ? "animate-pulse-ring" : ""}`}
      style={{ backgroundColor: whatsapp ? "#1f9d55" : "hsl(var(--primary))" }}
    >
      {whatsapp ? (
        <FontAwesomeIcon icon={faWhatsapp} className="size-7" aria-hidden="true" />
      ) : (
        <Phone className="size-6" aria-hidden="true" />
      )}
    </a>
  );
}
