export const mainNavigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "Sports & events", href: "/sports-events/" },
  { label: "Occupational health & safety and ergonomics", href: "/occupational-health/" },
  { label: "About", href: "/about/" },
  { label: "Our clinics", href: "/our-clinics/" },
  { label: "Partner with us", href: "/foundation/" },
  { label: "Book", href: "/book/" },
] as const;

export const footerNavigation = [
  {
    title: "Oleander Physio Clinic",
    links: [
      { label: "About", href: "/about/" },
      { label: "Our clinics", href: "/our-clinics/" },
      { label: "Partner with us", href: "/foundation/" },
      { label: "Book an appointment", href: "/book/" },
    ],
  },
  {
    title: "Our services",
    links: [
      { label: "Clinical services", href: "/services/" },
      { label: "Sports & event physiotherapy", href: "/sports-events/" },
      { label: "Occupational health & safety and ergonomics", href: "/occupational-health/" },
      { label: "Health videos", href: "/videos/" },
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
