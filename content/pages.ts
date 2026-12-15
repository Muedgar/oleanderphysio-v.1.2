import { clinicImages, imageAltText } from "./assets";
import { serviceGroups, services } from "./services";
import { siteConfig } from "./site";

export const homePage = {
  eyebrow: siteConfig.tagline,
  title: "Rehabilitation for all,",
  titleLight: "across Africa.",
  mission:
    "We make evidence-based rehabilitation accessible, so people regain function and return to the life they know.",
  missionLight:
    "Oleander Physio Clinic is a growing rehabilitation provider with one goal: to become a trusted rehabilitation service provider in Africa, reaching the places where care is needed most.",
  intro: siteConfig.clinicsLine,
  heroImage: clinicImages.rwandaCourtyard,
  heroImageAlt: imageAltText.rwandaCourtyard,
  aboutLead:
    "Accessible, evidence-based rehabilitation that restores function, not just eases pain.",
  servicesIntro:
    "The same specialist care at each of our clinics, from sports injuries to stroke recovery.",
  pathwaysIntro:
    "Care is grouped around what your body needs next. Every pathway starts with an assessment and a plan.",
} as const;

export const servicesPage = {
  title: "Our clinic",
  titleLight: "services",
  intro:
    "The same specialist care at each of our clinics. Start with what has changed in your body, then find the pathway closest to the support you need.",
  heroImage: "/images/clinic/treatment-hip-mobilisation.webp",
  heroImageAlt: "Physiotherapist mobilising a patient's hip at Oleander Physio Clinic",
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
  titleLight: "Oleander Physio Clinic",
  intro:
    "Our story, our values and the team behind your recovery, in The Gambia and Rwanda.",
  heroImage: "/images/clinic/gambia-cornerstone-front.webp",
  heroImageAlt: "Oleander Physio Clinic at The Cornerstone Center in Bakau, The Gambia",
} as const;

export const clinicsPage = {
  title: "Our",
  titleLight: "clinics",
  intro:
    "Two clinics, one standard of care. Call, WhatsApp or visit the clinic nearest to you.",
  heroImage: "/images/clinic/rwanda-entrance-poster.webp",
  heroImageAlt: "Entrance of Oleander Physio Clinic in Masaka, Kigali",
} as const;

export const videosPage = {
  title: "Learn with",
  titleLight: "Oleander Physio Clinic",
  intro:
    "Health tips, exercises and stories from our physiotherapists and patients.",
  heroImage: clinicImages.treatmentSession,
  heroImageAlt: imageAltText.treatmentSession,
} as const;

export const foundationPage = {
  title: "Partner",
  titleLight: "with us",
  intro:
    "Invest, donate, partner or volunteer. Through Oleander Physio Clinic and the Oleander Foundation, our community arm, you help bring rehabilitation to people who face barriers to care in The Gambia, Rwanda and beyond.",
  heroImage: "/images/clinic/workplace-wheelchair-training.webp",
  heroImageAlt: "Oleander Physio Clinic team practising wheelchair assistance",
  focus: [
    {
      title: "Access to care",
      body: "Rehabilitation for people who cannot afford it or live far from a clinic.",
    },
    {
      title: "Children",
      body: "Early physiotherapy, mobility aids and support for families.",
    },
    {
      title: "Community education",
      body: "Health talks, workshops and caregiver training in schools, workplaces and neighbourhoods.",
    },
  ],
  ways: [
    {
      id: "invest",
      short: "Help open new clinics across Africa.",
      title: "Invest",
      body: "We are growing country by country. Investors and development partners can help open new clinics, train physiotherapists and bring rehabilitation to more of Africa.",
      cta: "Talk to us about investing",
      subject: "Investing in Oleander Physio Clinic",
    },
    {
      id: "donate",
      short: "Fund care for patients who cannot pay.",
      title: "Donate",
      body: "Fund therapy sessions, mobility aids and outreach for patients who cannot pay. Contact us and we will share how to give and how your gift is used.",
      cta: "Give to the Foundation",
      subject: "Donation to the Oleander Foundation",
    },
    {
      id: "partner",
      short: "Work with us on referrals and outreach.",
      title: "Partner with us",
      body: "Hospitals, NGOs, schools, employers and sports organisations: work with us on referrals, outreach programmes and community projects.",
      cta: "Become a partner",
      subject: "Partnership with the Oleander Foundation",
    },
    {
      id: "help",
      short: "Physios, students and volunteers welcome.",
      title: "Help the clinic",
      body: "We welcome physiotherapists, students on placement, volunteers for outreach days, and people who can help with equipment, transport, design or IT.",
      cta: "Offer your help",
      subject: "I would like to help Oleander Physio Clinic",
    },
  ],
} as const;
