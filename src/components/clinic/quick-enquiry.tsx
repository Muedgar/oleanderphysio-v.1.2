"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";

import { clinics, type ClinicId } from "../../../content";
import { cn } from "@/lib/utils";

const topics = [
  "Book an appointment",
  "A question about my condition",
  "Insurance and fees",
  "Sports or event physiotherapy",
  "Occupational health for my workplace",
  "Partnership, donation or volunteering",
  "Something else",
];

// Quick enquiry: sends the message by email or WhatsApp to the chosen clinic.
// Nothing is stored on the website.
export function QuickEnquiry({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  const [clinicId, setClinicId] = useState<ClinicId>(clinics[1]?.id ?? clinics[0].id);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState("");
  const clinic = clinics.find((item) => item.id === clinicId) ?? clinics[0];

  const text = [
    `Hello Oleander Physio Clinic (${clinic.shortLabel}),`,
    "",
    message.trim() || topic,
    "",
    `Name: ${name.trim() || "-"}`,
    `Phone or email: ${contact.trim() || "-"}`,
  ].join("\n");

  function sendEmail(event: FormEvent) {
    event.preventDefault();
    const subject = `${topic} - website enquiry`;
    window.location.href = `mailto:${clinic.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  }

  const whatsappBase = clinic.whatsappHref?.split("?")[0];
  const field = cn(
    "mt-1.5 w-full rounded-xl border px-4 py-3 text-base outline-none transition focus:ring-2 focus:ring-primary",
    inverse ? "border-white/15 bg-white/10 text-white placeholder:text-white/50" : "border-clinic-mint bg-white",
  );
  const label = cn("block text-sm font-semibold", inverse ? "text-white/85" : "text-foreground");

  return (
    <form onSubmit={sendEmail} className={cn("grid gap-4", className)} aria-label="Quick enquiry">
      <fieldset>
        <legend className={label}>Which clinic?</legend>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          {clinics.map((item) => (
            <label
              key={item.id}
              className={cn(
                "cursor-pointer rounded-xl border px-4 py-3 text-center text-sm font-semibold transition",
                item.id === clinicId
                  ? "border-primary bg-primary text-white"
                  : inverse
                    ? "border-white/15 text-white/80 hover:bg-white/10"
                    : "border-clinic-mint bg-white hover:bg-clinic-ice",
              )}
            >
              <input
                type="radio"
                name="clinic"
                value={item.id}
                checked={item.id === clinicId}
                onChange={() => setClinicId(item.id)}
                className="sr-only"
              />
              {item.shortLabel}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Your name
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </label>
        <label className={label}>
          Phone or email
          <input className={field} value={contact} onChange={(e) => setContact(e.target.value)} autoComplete="tel" />
        </label>
      </div>
      <label className={label}>
        About
        <select className={field} value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topics.map((item) => (
            <option key={item} className="text-foreground">
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className={label}>
        Your message
        <textarea
          className={cn(field, "min-h-28")}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us briefly how we can help."
        />
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="submit"
          className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-clinic-teal-dark"
        >
          <Mail className="size-4" aria-hidden="true" />
          Send by email
        </button>
        {whatsappBase ? (
          <a
            href={`${whatsappBase}?text=${encodeURIComponent(text)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1f9d55] px-6 font-semibold text-white transition hover:-translate-y-0.5"
          >
            <FontAwesomeIcon icon={faWhatsapp} className="size-4" aria-hidden="true" />
            Send on WhatsApp
          </a>
        ) : null}
      </div>
      <p className={cn("text-xs", inverse ? "text-white/55" : "text-muted-foreground")}>
        Your message opens in your email or WhatsApp app, addressed to the {clinic.shortLabel} clinic. Please do not share
        detailed medical records here.
      </p>
    </form>
  );
}
