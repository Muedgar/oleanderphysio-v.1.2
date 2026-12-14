// One entry per Oleander clinic. To open a new clinic, add one object here:
// the clinic cards, footer, country switch, booking block and search data all
// read from this list.

export type ClinicId = "gambia" | "rwanda";

export type Clinic = {
  id: ClinicId;
  name: string;
  country: string;
  shortLabel: string;
  city: string;
  addressLines: string[];
  addressLocality: string;
  addressCountryCode: string;
  receptionPhone: string;
  receptionHref: string;
  managementPhone: string;
  managementHref: string;
  /** Leave empty until the clinic confirms its WhatsApp number. */
  whatsappHref?: string;
  email: string;
  hours: { days: string; time: string }[];
  /** Schema.org opening hours, e.g. "Mo-Fr 09:00-17:00". */
  openingHoursSpec: string[];
  /** Leave empty to hide the line. */
  insuranceAccepted: string[];
  /** Logos shown with the insurers, in the same order. */
  insuranceLogos?: { name: string; src: string }[];
  /** Described by type, never by name. Leave empty to hide the line. */
  partners: string[];
  communityWork: string[];
  /** Leave empty to show the logo until a clinic photo is supplied. */
  photo: string;
  photoAlt: string;
  mapsUrl: string;
  mapEmbedUrl: string;
  reviewUrl: string;
  since: number;
};

export const clinics: Clinic[] = [
  {
    id: "gambia",
    name: "Oleander Physio Clinic, The Gambia",
    country: "The Gambia",
    shortLabel: "The Gambia",
    city: "Bakau",
    addressLines: [
      "Ground floor, Cornerstone Center",
      "Bertil Harding Highway, opposite the Election House, next to Fatou Golden Plaza",
      "Bakau, The Gambia",
    ],
    addressLocality: "Bakau",
    addressCountryCode: "GM",
    receptionPhone: "+220 87 753 8791",
    receptionHref: "tel:+220877538791",
    managementPhone: "+220 87 700 3598",
    managementHref: "tel:+220877003598",
    whatsappHref: "https://wa.me/220877538791?text=Hello%20Oleander%20Physio%20Clinic%2C%20I%27d%20like%20to%20book%20an%20appointment.",
    email: "oleanderphysioclinic@gmail.com",
    hours: [
      { days: "Monday to Friday", time: "9:00 to 17:00" },
      { days: "Saturday", time: "9:30 to 14:00" },
    ],
    openingHoursSpec: ["Mo-Fr 09:00-17:00", "Sa 09:30-14:00"],
    insuranceAccepted: ["Central Bank of The Gambia", "GamSwitch"],
    insuranceLogos: [
      { name: "Central Bank of The Gambia", src: "/images/insurers/central-bank-of-the-gambia.webp" },
      { name: "GamSwitch", src: "/images/insurers/gamswitch.png" },
    ],
    partners: [
      "National institutions",
      "Football academies",
      "Fitness coaches",
    ],
    communityWork: [
      "Workshops on safe lifting and football injury prevention",
      "Outreach for people who cannot afford care",
    ],
    photo: "/images/clinic/gambia-cornerstone.webp",
    photoAlt:
      "The Cornerstone Center in Bakau, home of Oleander Physio Clinic in The Gambia",
    mapsUrl: "https://maps.google.com/maps?cid=10863566040862206522",
    mapEmbedUrl:
      "https://maps.google.com/maps?cid=10863566040862206522&output=embed",
    reviewUrl: "https://maps.google.com/maps?cid=10863566040862206522",
    since: 2023,
  },
  {
    id: "rwanda",
    name: "Oleander Physio Clinic, Rwanda",
    country: "Rwanda",
    shortLabel: "Rwanda",
    city: "Masaka, Kigali",
    addressLines: [
      "Masaka, Kigali, opposite the new CHUK site",
      "Kigali, Rwanda",
    ],
    addressLocality: "Kigali",
    addressCountryCode: "RW",
    receptionPhone: "+250 799 419 554",
    receptionHref: "tel:+250799419554",
    managementPhone: "+250 785 303 654",
    managementHref: "tel:+250785303654",
    whatsappHref: "https://wa.me/250799419554?text=Hello%20Oleander%20Physio%20Clinic%2C%20I%27d%20like%20to%20book%20an%20appointment.",
    email: "oleanderphysiorw@gmail.com",
    hours: [
      { days: "Monday to Friday", time: "8:00 to 18:30" },
      { days: "Saturday", time: "9:00 to 15:00" },
    ],
    openingHoursSpec: ["Mo-Fr 08:00-18:30", "Sa 09:00-15:00"],
    insuranceAccepted: [],
    partners: [],
    communityWork: [
      "Free consultations for neighbours",
      "Physiotherapy health talks in the community and in schools",
    ],
    photo: "/images/clinic/rwanda-courtyard.webp",
    photoAlt: "Courtyard and entrance of Oleander Physio Clinic in Masaka, Kigali",
    mapsUrl: "https://maps.google.com/maps?cid=1294217400945870437",
    mapEmbedUrl:
      "https://maps.google.com/maps?cid=1294217400945870437&output=embed",
    reviewUrl: "https://maps.google.com/maps?cid=1294217400945870437",
    since: 2026,
  },
];

export const defaultClinicId: ClinicId = "gambia";

export function getClinic(id: ClinicId): Clinic {
  return clinics.find((clinic) => clinic.id === id) ?? clinics[0];
}

export function clinicEmailHref(clinic: Clinic, subject?: string) {
  return subject
    ? `mailto:${clinic.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${clinic.email}`;
}

// Social profiles. Leave href empty to hide an icon until the link is confirmed.
export const socialLinks = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/oleander_physio/",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/p/Oleander-Physio-Clinic-61550732383137",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@oleander_physio_clinic",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "",
  },
] as const;

export const activeSocialLinks = socialLinks.filter((link) => link.href);
