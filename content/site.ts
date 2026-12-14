import { brandAssets } from "./assets";
import { clinics } from "./clinics";

export const siteConfig = {
  name: "Oleander Physio Clinic",
  legalName: "Oleander Physio Clinic",
  alternateNames: ["Oleander Physio", "OPC"],
  tagline: "Your Path To Recovery",
  description:
    "Physiotherapy and rehabilitation in Bakau, The Gambia and Masaka, Kigali, Rwanda. Sports, musculoskeletal, neurological and workplace care.",
  locale: "en",
  siteUrl: "https://www.oleanderphysio.com",
  logo: brandAssets.logo,
  favicon: brandAssets.favicon,
  appleTouchIcon: brandAssets.appleTouchIcon,
  clinicsLine: "Clinics in Bakau, The Gambia and Masaka, Kigali, Rwanda.",
  clinics,
  primaryCallToAction: {
    label: "Book an appointment",
    href: "/book/",
  },
} as const;

export const brandPalette = {
  teal: "#2bb4a7",
  deepTeal: "#168f86",
  mint: "#d7f2ef",
  ink: "#102a2a",
  softGray: "#f5f7f7",
  white: "#ffffff",
} as const;
