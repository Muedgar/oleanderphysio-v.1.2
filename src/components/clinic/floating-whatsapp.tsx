"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { X } from "lucide-react";
import { useState } from "react";

import { clinics } from "../../../content";
import { cn } from "@/lib/utils";

// Floating WhatsApp button on phones. Tapping it lets people pick their clinic.
export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const withWhatsApp = clinics.filter((clinic) => clinic.whatsappHref);
  if (!withWhatsApp.length) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 md:hidden">
      {open ? (
        <div className="animate-rise w-64 rounded-2xl bg-white p-2 shadow-soft ring-1 ring-black/5">
          <p className="px-3 pb-1 pt-2 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
            WhatsApp a clinic
          </p>
          {withWhatsApp.map((clinic) => (
            <a
              key={clinic.id}
              href={clinic.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl px-3 py-3 font-semibold text-foreground hover:bg-muted"
            >
              <FontAwesomeIcon icon={faWhatsapp} className="size-5 text-[#1f9d55]" aria-hidden="true" />
              <span>
                {clinic.shortLabel}
                <span className="block text-xs font-normal text-muted-foreground">{clinic.city}</span>
              </span>
            </a>
          ))}
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? "Close WhatsApp options" : "WhatsApp us"}
        className={cn(
          "focus-ring flex size-14 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-soft",
          !open && "animate-pulse-ring",
        )}
      >
        {open ? (
          <X className="size-6" aria-hidden="true" />
        ) : (
          <FontAwesomeIcon icon={faWhatsapp} className="size-7" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
