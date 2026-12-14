import { clinicImages } from "./assets";
import { activeSocialLinks, clinics } from "./clinics";
import { conditions } from "./conditions";
import { siteConfig } from "./site";

export const defaultSeo = {
  title: siteConfig.name,
  titleTemplate: `%s | ${siteConfig.name}`,
  description: siteConfig.description,
  canonical: siteConfig.siteUrl,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    url: siteConfig.siteUrl,
    image: `${siteConfig.siteUrl}${clinicImages.rwandaCourtyard}`,
  },
} as const;

export type PageSeo = {
  title: string;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
};

export const pageSeo = {
  home: {
    title: "Oleander Physio Clinic | Physiotherapy in The Gambia and Rwanda",
    description:
      "Physiotherapy and rehabilitation in Bakau, The Gambia and Masaka, Kigali, Rwanda. Sports, musculoskeletal, neurological and workplace care.",
    path: "/",
    image: clinicImages.rwandaCourtyard,
    imageAlt: "Courtyard and entrance of Oleander Physio Clinic in Masaka, Kigali",
  },
  services: {
    title: "Physiotherapy Services",
    description:
      "Sports, orthopaedic, neurological, paediatric, women's health, cardiorespiratory, geriatric and workplace physiotherapy at Oleander Physio Clinic's clinics in Kigali, Rwanda and Bakau, The Gambia.",
    path: "/services/",
    image: clinicImages.rwandaRehabRoom,
    imageAlt: "Rehabilitation room at Oleander Physio Clinic",
  },
  about: {
    title: "About Oleander Physio Clinic",
    description:
      "Oleander Physio Clinic began in Bakau, The Gambia in 2023 and opened in Masaka, Kigali, Rwanda in 2026. Two countries today. Across Africa tomorrow.",
    path: "/about/",
    image: clinicImages.rwandaReception,
    imageAlt: "Oleander Physio Clinic reception desk",
  },
  clinics: {
    title: "Our Clinics in Kigali, Rwanda and Bakau, The Gambia",
    description:
      "Addresses, phone numbers, opening hours and maps for Oleander Physio Clinic physiotherapy clinics in Masaka, Kigali, Rwanda and Bakau, The Gambia.",
    path: "/our-clinics/",
    image: clinicImages.gambiaBuilding,
    imageAlt: "Oleander Physio Clinic at the Cornerstone Center, Bakau",
  },
  book: {
    title: "Book a Physiotherapy Appointment",
    description:
      "Book physiotherapy in Kigali, Rwanda or Bakau, The Gambia. Call or WhatsApp your nearest Oleander Physio Clinic location.",
    path: "/book/",
    image: clinicImages.rwandaEntrance,
    imageAlt: "Entrance of Oleander Physio Clinic in Masaka, Kigali",
  },
  videos: {
    title: "Physiotherapy Videos: Health Tips and Exercises",
    description:
      "Health tips, exercises and patient stories from Oleander Physio Clinic physiotherapists in Rwanda and The Gambia, in English and Kinyarwanda.",
    path: "/videos/",
    image: clinicImages.treatmentSession,
    imageAlt: "Oleander Physio Clinic physiotherapist treating a patient",
  },
  sportsEvents: {
    title: "Sports and Event Physiotherapy in The Gambia and Rwanda",
    description:
      "Event-by-event physiotherapy for clubs, teams, universities, arenas and tournaments in The Gambia and Rwanda: before, during and after every event. Free injury-prevention session for clubs.",
    path: "/sports-events/",
    image: clinicImages.rwandaRehabRoom,
    imageAlt: "Rehabilitation room at Oleander Physio Clinic",
  },
  occupationalHealth: {
    title: "Occupational Health & Safety and Ergonomics for Employers",
    description:
      "Occupational health and ergonomics for employers in The Gambia and Rwanda: a pilot and five packages, with ergonomic assessments, staff training and corporate wellness by licensed health professionals.",
    path: "/occupational-health/",
    image: "/images/clinic/workplace-staff-training.webp",
    imageAlt: "Oleander Physio Clinic staff training session",
  },
  foundation: {
    title: "Partner With Us: Invest, Donate, Partner or Volunteer",
    description:
      "The Oleander Foundation brings rehabilitation to children and adults who face barriers to care in Rwanda and The Gambia. Donate, partner with us or offer your help.",
    path: "/foundation/",
    image: clinicImages.rwandaPaediatricRoom,
    imageAlt: "Paediatric room at Oleander Physio Clinic",
  },
  conditions: {
    title: "Common Problems We Treat",
    description:
      "Plain-language guides to low back pain, sciatica, knee injuries, sports injuries, stroke recovery and neck pain, and how physiotherapy helps.",
    path: "/conditions/",
    image: clinicImages.treatmentSession,
    imageAlt: "Oleander Physio Clinic physiotherapist treating a patient",
  },
} satisfies Record<string, PageSeo>;

export const seoKeywords = [
  "Oleander Physio Clinic",
  "physiotherapy Kigali",
  "physiotherapy Masaka",
  "sports physiotherapy Rwanda",
  "physiotherapy Rwanda",
  "physiotherapy Bakau",
  "physiotherapy The Gambia",
  "sports physiotherapy Gambia",
  "rehabilitation clinic Africa",
];

export const sitemapPages = [
  { path: pageSeo.home.path, priority: 1, changeFrequency: "monthly" },
  { path: pageSeo.book.path, priority: 0.95, changeFrequency: "monthly" },
  { path: pageSeo.services.path, priority: 0.9, changeFrequency: "monthly" },
  { path: pageSeo.clinics.path, priority: 0.9, changeFrequency: "monthly" },
  { path: pageSeo.about.path, priority: 0.75, changeFrequency: "yearly" },
  { path: pageSeo.conditions.path, priority: 0.7, changeFrequency: "yearly" },
  { path: pageSeo.videos.path, priority: 0.7, changeFrequency: "monthly" },
  { path: pageSeo.foundation.path, priority: 0.7, changeFrequency: "yearly" },
  { path: pageSeo.sportsEvents.path, priority: 0.85, changeFrequency: "yearly" },
  { path: pageSeo.occupationalHealth.path, priority: 0.85, changeFrequency: "yearly" },
  ...conditions.map((condition) => ({
    path: `/conditions/${condition.slug}/`,
    priority: 0.7,
    changeFrequency: "yearly" as const,
  })),
] as const;

const socialUrls = activeSocialLinks.map((link) => link.href);

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  "@id": `${siteConfig.siteUrl}/#organization`,
  name: siteConfig.name,
  alternateName: siteConfig.alternateNames,
  url: siteConfig.siteUrl,
  logo: `${siteConfig.siteUrl}${siteConfig.logo}`,
  slogan: siteConfig.tagline,
  description: siteConfig.description,
  medicalSpecialty: "Physiotherapy",
  areaServed: clinics.map((clinic) => clinic.country),
  sameAs: socialUrls,
  subOrganization: clinics.map((clinic) => ({
    "@id": `${siteConfig.siteUrl}/our-clinics/#${clinic.id}`,
  })),
};

export const clinicsJsonLd = clinics.map((clinic) => ({
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${siteConfig.siteUrl}/our-clinics/#${clinic.id}`,
  name: clinic.name,
  url: `${siteConfig.siteUrl}/our-clinics/#${clinic.id}`,
  image: `${siteConfig.siteUrl}${clinic.photo || siteConfig.logo}`,
  logo: `${siteConfig.siteUrl}${siteConfig.logo}`,
  telephone: clinic.receptionPhone,
  email: clinic.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: clinic.addressLines.slice(0, -1).join(", "),
    addressLocality: clinic.addressLocality,
    addressCountry: clinic.addressCountryCode,
  },
  hasMap: clinic.mapsUrl,
  openingHours: clinic.openingHoursSpec,
  medicalSpecialty: "Physiotherapy",
  parentOrganization: { "@id": `${siteConfig.siteUrl}/#organization` },
  ...(clinic.insuranceAccepted.length
    ? { paymentAccepted: clinic.insuranceAccepted.join(", ") }
    : {}),
  sameAs: socialUrls,
}));

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.siteUrl}/#website`,
  name: siteConfig.name,
  url: siteConfig.siteUrl,
  description: siteConfig.description,
  inLanguage: "en",
  publisher: { "@id": `${siteConfig.siteUrl}/#organization` },
};
