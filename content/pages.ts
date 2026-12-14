import { clinicImages, imageAltText } from "./assets";
import { serviceGroups, services } from "./services";
import { siteConfig } from "./site";

export const homePage = {
  eyebrow: siteConfig.tagline,
  title: "Modern rehabilitation,",
  titleLight: "across Africa.",
  intro: siteConfig.clinicsLine,
  heroImage: clinicImages.rwandaCourtyard,
  heroImageAlt: imageAltText.rwandaCourtyard,
  aboutLead:
    "Accessible, evidence-based rehabilitation that restores function, not just eases pain.",
  servicesIntro:
    "The same specialist care at every Oleander clinic, from sports injuries to stroke recovery.",
  pathwaysIntro:
    "Care is grouped around what your body needs next. Every pathway starts with an assessment and a plan.",
} as const;

export const servicesPage = {
  title: "Our clinic",
  titleLight: "services",
  intro:
    "The same specialist care at every Oleander clinic. Start with what has changed in your body, then find the pathway closest to the support you need.",
  heroImage: clinicImages.rwandaRehabRoom,
  heroImageAlt: imageAltText.rwandaRehabRoom,
  groups: serviceGroups,
  services,
  employers: {
    title: "For",
    titleLight: "employers",
    body: "Occupational health and ergonomics for employers: fewer injuries, fewer sick days, safer work. We observe how staff do a routine task, train them in safer ways to work, then recheck the task.",
    points: [
      "Delivered by licensed health professionals",
      "Sessions take under an hour and fit within a shift",
      "Training in Kinyarwanda and English",
      "For factories, offices, banks, hospitals, schools and airports",
    ],
  },
} as const;

export const aboutPage = {
  title: "About",
  titleLight: "Oleander",
  intro:
    "A growing rehabilitation provider with clinics in The Gambia and Rwanda, and a goal to reach the places across Africa where care is needed most.",
  heroImage: clinicImages.rwandaReception,
  heroImageAlt: imageAltText.rwandaReception,
} as const;

export const clinicsPage = {
  title: "Our",
  titleLight: "clinics",
  intro:
    "Two clinics, one standard of care. Call, WhatsApp or visit the clinic nearest to you.",
  heroImage: clinicImages.rwandaEntrance,
  heroImageAlt: imageAltText.rwandaEntrance,
} as const;

export const videosPage = {
  title: "Learn with",
  titleLight: "Oleander",
  intro:
    "Health tips, exercises and stories from our physiotherapists and patients.",
  heroImage: clinicImages.treatmentSession,
  heroImageAlt: imageAltText.treatmentSession,
} as const;
