export const mainNavigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "Sports & events", href: "/sports-events/" },
  { label: "Occupational health", href: "/occupational-health/" },
  { label: "About", href: "/about/" },
  { label: "Our clinics", href: "/our-clinics/" },
  { label: "Partner with us", href: "/foundation/" },
  { label: "Book", href: "/book/" },
] as const;

export const footerNavigation = [
  {
    title: "Oleander Physio Clinic",
    links: [
      { label: "Services", href: "/services/" },
      { label: "About", href: "/about/" },
      { label: "Our clinics", href: "/our-clinics/" },
      { label: "Videos", href: "/videos/" },
      { label: "Partner with us", href: "/foundation/" },
      { label: "Book an appointment", href: "/book/" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Sports Physiotherapy", href: "/services/#sports-physiotherapy" },
      { label: "Neurological Physiotherapy", href: "/services/#neurological-physiotherapy" },
      { label: "Paediatric Physiotherapy", href: "/services/#paediatric-physiotherapy" },
      { label: "Sports and event physiotherapy", href: "/sports-events/" },
      { label: "Occupational health and ergonomics", href: "/occupational-health/" },
    ],
  },
  {
    title: "Common problems",
    links: [
      { label: "Low back pain", href: "/conditions/low-back-pain/" },
      { label: "Sciatica", href: "/conditions/sciatica/" },
      { label: "Knee injuries", href: "/conditions/knee-injuries/" },
      { label: "Stroke recovery", href: "/conditions/stroke-recovery/" },
    ],
  },
] as const;
