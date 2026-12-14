// Services for organisations, taken from Oleander Physio Clinic's proposals and
// the occupational health and ergonomics brochure. Partners and clients are
// described by type only, never by name.

export const sportsEvents = {
  title: "Sports and",
  titleLight: "event physiotherapy",
  intro:
    "Physiotherapy for clubs, teams, schools, universities, arenas and tournaments, booked event by event. No permanent contract needed.",
  heroImage: "/images/clinic/sports-knee-rehab.webp",
  heroImageAlt: "Physiotherapist guiding a footballer through single-leg balance rehabilitation",
  gallery: [
    {
      src: "/images/clinic/sports-basketball-match.webp",
      alt: "Basketball players competing in an indoor arena",
      caption: "Match-day cover",
    },
    {
      src: "/images/clinic/sports-band-training.webp",
      alt: "Physiotherapist coaching a basketball player through resistance band training",
      caption: "Return-to-play training",
    },
  ],
  whoFor: [
    { title: "Clubs and academies", body: "Injury care, rehab and prevention for your players." },
    { title: "Schools and universities", body: "Support for student athletes and sports teams." },
    { title: "Arenas and venues", body: "A physiotherapy partner for the events you host." },
    { title: "Tournaments and organisers", body: "Cover for matches, tournament days and training camps." },
    { title: "Golf and recreation", body: "Physio points, screening days and member programmes." },
    { title: "Visiting teams", body: "Local assessment, treatment and clinic referrals." },
  ],
  sports: ["Football", "Basketball", "Boxing", "Golf", "Athletics", "Corporate sport"],
  phases: [
    {
      title: "Before",
      items: [
        "Agree the event's needs with organisers and the medical team",
        "Set up a treatment area and equipment",
        "Warm-up and injury-prevention advice",
      ],
    },
    {
      title: "During",
      items: [
        "Physiotherapy cover for agreed training and match hours",
        "Assessment of muscle and joint complaints",
        "Sports taping and first care of minor strains and sprains",
        "Referral to medical services when needed",
      ],
    },
    {
      title: "After",
      items: [
        "Follow-up physiotherapy at our clinic",
        "Rehabilitation and a gradual return to training",
        "Updates to team medical staff, with the athlete's consent",
      ],
    },
  ],
  bookings: [
    { title: "Single match", body: "Cover for agreed match-day hours." },
    { title: "Tournament day", body: "A dedicated physiotherapist for scheduled matches." },
    { title: "Multi-day tournament", body: "Scheduled cover throughout the competition." },
    { title: "Training camp", body: "Support during preparation and training." },
    { title: "Visiting team", body: "Assessment, rehab and clinic referrals while in town." },
  ],
  quoteFactors: [
    "Type of event",
    "Date and duration",
    "Number of teams or participants",
    "Physiotherapists needed",
    "Equipment and supplies",
  ],
  freeSession: {
    title: "Free injury-prevention session",
    body: "A free 60 to 90 minute introduction for your athletes and players: warm-ups, safe technique and recovery advice, at a time that suits you.",
  },
  safetyNote:
    "Our service supplements, and does not replace, the event's designated medical and emergency arrangements.",
  experience:
    "Our team includes event physiotherapists with international tournament experience and a FIFA Diploma in Football Medicine. In The Gambia we work with football academies and fitness coaches.",
} as const;

export type WorkplacePackage = {
  number: number;
  tag: string;
  title: string;
  price: string;
  unit: string;
  items: string[];
  timeOnSite: string;
};

export const occupationalHealth = {
  title: "Occupational health",
  titleLight: "and ergonomics",
  intro:
    "Put your safety policy to work. Occupational health and ergonomics for employers: fewer injuries, fewer sick days, safer work.",
  heroImage: "/images/clinic/workplace-staff-training.webp",
  heroImageAlt: "Oleander Physio Clinic staff training session",
  photos: [
    {
      src: "/images/clinic/workplace-wheelchair-training.webp",
      caption: "Wheelchair assistance practice, The Gambia",
    },
    {
      src: "/images/clinic/workplace-staff-training.webp",
      caption: "Staff training session",
    },
  ],
  steps: [
    { title: "Observe", body: "See how staff do a routine task." },
    { title: "Train", body: "Practise safer ways to work." },
    { title: "Report and follow-up", body: "Recheck the task and prioritise practical changes." },
  ],
  pilot: {
    price: "RWF 150,000",
    note: "excl. VAT, plus travel for sites outside Kigali",
    facts: ["1 site, one task", "Up to 25 staff", "About 1 hour on site"],
    body: "A 20-minute task assessment, a 45-minute training session, an action report and a follow-up call. The pilot fee counts towards any package booked within 30 days.",
  },
  controls: [
    "Remove the risk",
    "Use a safer option",
    "Change the equipment",
    "Change how work is done",
    "Protective gear",
  ],
  workplaces: [
    "Factories and warehouses",
    "Offices and banks",
    "Hospitals",
    "Schools",
    "Airports and logistics",
  ],
  promises: [
    "Delivered by licensed health professionals",
    "Sessions take under an hour and fit within a shift",
    "Training in Kinyarwanda and English",
  ],
  packagesNote:
    "Starting rates in RWF for one site and up to 25 staff. All prices exclude VAT; travel is charged for sites outside Kigali.",
  packages: [
    {
      number: 1,
      tag: "Start here",
      title: "Workplace Health Awareness and Basic Ergonomic Assessment",
      price: "240,000",
      unit: "RWF / programme",
      items: [
        "Task assessment",
        "Two 45-minute training sessions",
        "Recheck of the task",
        "Action report and follow-up call",
        "One site, up to 25 staff",
      ],
      timeOnSite: "Two visits",
    },
    {
      number: 2,
      tag: "Fix a known problem",
      title: "Workplace Safety and Injury Prevention",
      price: "350,000",
      unit: "RWF / project",
      items: [
        "Targeted assessment of up to two tasks",
        "Two 45-minute hands-on sessions",
        "Recheck of the tasks",
        "Prevention action plan",
        "One site, up to 25 staff",
      ],
      timeOnSite: "About one month, including the recheck",
    },
    {
      number: 3,
      tag: "Ongoing on-site care",
      title: "Corporate Wellness and Physiotherapy",
      price: "625,000",
      unit: "RWF / month",
      items: [
        "Two on-site visits a month, up to 3 hours each",
        "Staff consultations on site",
        "A 45-minute group session every month",
        "Quarterly recheck of priority tasks and report",
        "Month by month, or 10% off when you book 3 months",
      ],
      timeOnSite: "About six hours a month",
    },
    {
      number: 4,
      tag: "High-risk sites",
      title: "Industrial and High-Risk Workplace Programme",
      price: "600,000",
      unit: "RWF / project",
      items: [
        "Up to two job-task assessments",
        "Two 45-minute practical sessions",
        "Specialist safe-handling guidance",
        "Return-to-work planning template",
        "Recheck of the job step and action report",
        "Free first clinic consultation for workers",
      ],
      timeOnSite: "About one month, including the recheck",
    },
    {
      number: 5,
      tag: "Full-year programme",
      title: "Corporate Health Partnership",
      price: "6,000,000",
      unit: "RWF / year",
      items: [
        "Needs assessment and annual plan",
        "One half-day site visit every month",
        "Four 45-minute group sessions a year",
        "Referral pathway to our clinic",
        "Quarterly reviews and a yearly recheck against the baseline",
        "Free first clinic consultation for workers",
      ],
      timeOnSite: "12 half-day visits a year",
    },
  ] satisfies WorkplacePackage[],
  goodToKnow: [
    "More than 25 staff? For Packages 1, 2 and 4, add 20% for every 10 extra people. Packages 3 and 5, or over 100 staff: we'll quote.",
    "Injured staff referred from any package get priority appointments at our clinic.",
    "Optional screening: individual staff screening from RWF 15,000 per person.",
    "Payment: 50% to book, balance after the report.",
    "Pilot credit: the pilot fee counts towards any package booked within 30 days.",
    "Prices are for Rwanda. For The Gambia, contact the Bakau clinic for a quote.",
  ],
} as const;
