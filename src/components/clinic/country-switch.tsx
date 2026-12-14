"use client";

import { Clock } from "lucide-react";

import { clinics } from "../../../content";
import { cn } from "@/lib/utils";
import { SocialLinks } from "@/components/social/social-links";
import { useClinic } from "./clinic-context";

export function CountrySwitch({ className }: { className?: string }) {
  const { clinic, setClinicId } = useClinic();

  return (
    <div
      role="radiogroup"
      aria-label="Choose your clinic"
      className={cn(
        "inline-flex rounded-full bg-white/10 p-0.5 border border-white/20",
        className,
      )}
    >
      {clinics.map((item) => {
        const active = item.id === clinic.id;
        return (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setClinicId(item.id)}
            className={cn(
              "focus-ring rounded-full px-3 py-1 text-xs font-semibold transition-colors",
              active
                ? "bg-white text-clinic-ink"
                : "text-white/80 hover:text-white",
            )}
          >
            {item.shortLabel}
          </button>
        );
      })}
    </div>
  );
}

export function TopBar() {
  const { clinic } = useClinic();

  return (
    <div className="bg-clinic-ink text-white">
      <div className="container flex min-h-10 items-center justify-between gap-3 py-1.5">
        <div className="flex min-w-0 items-center gap-3">
          <CountrySwitch />
          <p className="hidden min-w-0 items-center gap-1.5 truncate text-xs text-white/75 sm:flex">
            <Clock className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {clinic.city}:{" "}
              {clinic.hours.map((h) => `${shortDays(h.days)} ${h.time}`).join(" · ")}
            </span>
          </p>
        </div>
        <SocialLinks tone="inverse" size="sm" />
      </div>
    </div>
  );
}

function shortDays(days: string) {
  return days.replace("Monday to Friday", "Mon–Fri").replace("Saturday", "Sat");
}
