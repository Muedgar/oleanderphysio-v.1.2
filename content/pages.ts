import { clinicImages, promoImages } from "./assets";
import { serviceGroups, services } from "./services";
import { siteConfig } from "./site";

export const homePage = {
  eyebrow: siteConfig.tagline,
  title: "Modern rehabilitation, across Africa.",
  intro: siteConfig.clinicsLine,
  heroImage: clinicImages.hallwayOne,
  heroImageAlt: "Treatment area at Oleander Physio Clinic",
  servicesIntro:
    "The same specialist care at every Oleander clinic, from sports injuries to stroke recovery.",
  pathwaysIntro:
    "Care is grouped around what your body needs next. Every pathway starts with an assessment and a plan.",
} as const;

export const servicesPage = {
  title: "Physiotherapy services",
  intro:
    "The same specialist care at every Oleander clinic. Start with what has changed in your body, then find the pathway closest to the support you need.",
  groups: serviceGroups,
  services,
  employers: {
    title: "For employers",
    // DRAFT: the clinic will supply the final workplace health wording.
    body: "Oleander works with employers on workplace health: task assessments, ergonomics and safe lifting training, and ongoing staff wellness programmes. Sessions are delivered by licensed health professionals, in Kinyarwanda and English, and fit within a shift.",
    points: [
      "Workplace task and ergonomics assessments",
      "Safe lifting and injury prevention training",
      "Monthly staff wellness programmes",
      "Priority clinic appointments for referred staff",
    ],
  },
} as const;

export const aboutPage = {
  title: "About Oleander",
  intro:
    "A growing rehabilitation provider with clinics in The Gambia and Rwanda, and a goal to reach the places across Africa where care is needed most.",
  heroImage: clinicImages.hallwayTwo,
  heroImageAlt: "Oleander Physio Clinic care environment",
} as const;

export const clinicsPage = {
  title: "Our clinics",
  intro:
    "Two clinics, one standard of care. Call, WhatsApp or visit the clinic nearest to you.",
} as const;

export const bookPage = {
  title: "Book an appointment",
  intro:
    "Call or WhatsApp your nearest clinic. No forms: the team will find you a time and answer your questions.",
  shareImage: promoImages.appointment,
} as const;
