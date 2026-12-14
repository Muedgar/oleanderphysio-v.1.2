// Story, trust and extra sections from the website update brief (7 Dec 2026).
// Items marked DRAFT are placeholders for the clinic to confirm or replace.

export const ourStory = {
  // Wording approved by the clinic.
  body: "Oleander Physio Clinic is a growing rehabilitation provider with one goal: to become the largest rehabilitation service provider in Africa, reaching the places where care is needed most. We began in Bakau, The Gambia in 2023 and opened in Masaka, Kigali, Rwanda in 2026.",
  closer: "Two countries today. Across Africa tomorrow.",
  timeline: [
    { year: "2023", label: "The Gambia", detail: "Clinic opens in Bakau" },
    { year: "2026", label: "Rwanda", detail: "Clinic opens in Masaka, Kigali" },
    { year: "Next", label: "Across Africa", detail: "More countries to come" },
  ],
  founderLine:
    "Oleander Physio Clinic was founded by PT SIBO Erick, a physiotherapist with a vision for accessible rehabilitation across Africa.",
} as const;

// DRAFT founder note for PT SIBO Erick to approve or rewrite.
export const founderNote = {
  heading: "A note from",
  headingLight: "our founder",
  paragraphs: [
    "I started Oleander Physio Clinic to change how physiotherapy reaches people in Africa. Too many people live with pain, injury or disability simply because good rehabilitation is too far away or too expensive.",
    "We began in Bakau, The Gambia, and opened in Masaka, Kigali. Our goal is rehabilitation for all: care that restores function and helps people return to the life they know. This is Africans coming together to solve an African problem, one clinic and one country at a time.",
    "Thank you for trusting us with your recovery.",
  ],
  name: "PT SIBO Erick",
  role: "Founder and managing director",
  photo: "/images/team/sibo-erick.webp",
};

export const values = [
  {
    title: "Professional excellence",
    description:
      "Care is guided by professional standards, clinical reasoning, and respectful patient support.",
  },
  {
    title: "Movement restoration",
    description:
      "Physiotherapy focuses on recovery, pain management, strength, and confident movement.",
  },
  {
    title: "Long-term wellbeing",
    description:
      "Clients receive education and support that helps them move better and live healthier.",
  },
] as const;

export type Testimonial = {
  quote: string;
  credit: string;
};

export const featuredTestimonial: Testimonial = {
  quote:
    "Oleander is changing the scope of physiotherapy in The Gambia, with services we never had before. It really helps our players, including national team players, and players based abroad also come to Oleander.",
  credit: "Partner, sports fitness coach and sports scientist",
};

// Client quotes from the workplace health brochure, word for word, credited by role.
export const clientTestimonials: Testimonial[] = [
  {
    quote:
      "Staff better understood wheelchair assistance and continued using the training.",
    credit: "Airport ground handling company",
  },
  {
    quote:
      "The administration team reported fewer back-related complaints after the training.",
    credit: "Administration team, national financial institution",
  },
  {
    quote:
      "Staff gained a better understanding of workplace health and safety, and patients benefited from physiotherapy.",
    credit: "Former CEO, technology company",
  },
];

export const testimonials: Testimonial[] = [
  featuredTestimonial,
  ...clientTestimonials,
];

export type PatientStory = {
  title: string;
  body: string;
  /** A TikTok or other link to the story's video. */
  videoUrl?: string;
  /** id of a video in content/videos.json to play on the card. */
  videoId?: string;
  /** Set to true once the patient's written consent is on file. */
  consentOnFile: boolean;
};

export const patientStories: PatientStory[] = [
  {
    title: "Back to normal after spinal surgery",
    body: "A patient with sciatica had a lumbar discectomy. After surgery, he couldn't find a place for rehabilitation, and his pain began to return. At Oleander Physio Clinic, he followed a structured physiotherapy programme. His pain settled, and today he is back to his normal life.",
    videoId: "story-spinal-surgery",
    consentOnFile: true,
  },
  {
    title: "Pain-free after knee surgery",
    body: "After a partial meniscectomy and two months of rehabilitation in Dubai, a patient completed three more months of full rehabilitation at Oleander Physio Clinic. He is now back to normal activity, with no pain.",
    videoUrl: "https://vt.tiktok.com/ZSsT4KUnE/",
    consentOnFile: true,
  },
  {
    title: "Filling a gap in The Gambia",
    body: "As one of the first physiotherapy clinics in The Gambia, Oleander Physio Clinic has treated many people who had nowhere else to turn, from adults with long-standing low back pain to children whose conditions were first identified at our clinic. Paediatric physiotherapy is still a scarce service, and we are working to make it available to every family who needs it.",
    consentOnFile: true,
  },
];

export const publishedPatientStories = patientStories.filter(
  (story) => story.consentOnFile,
);

export type CommunityActivity = {
  title: string;
  place: string;
  description: string;
  image?: string;
  imageAlt?: string;
  videoId?: string;
};

export const communityActivities: CommunityActivity[] = [
  {
    title: "Health talks in schools",
    place: "Rwanda",
    description:
      "Our team visits schools to talk with pupils and teachers about healthy movement and growing bodies.",
    image: "/images/community/school-talk-3.webp",
    imageAlt: "Oleander Physio Clinic physiotherapist speaking to pupils at a school assembly in Rwanda",
  },
  {
    title: "Community health talks",
    place: "Rwanda",
    description:
      "Talks in the community on pain, movement and when to see a physiotherapist.",
    videoId: "community-outreach",
  },
  {
    title: "Free consultations for neighbours",
    place: "Masaka, Kigali",
    description:
      "From time to time the clinic opens its doors for free consultations for people living nearby.",
    image: "/images/clinic/rwanda-entrance.webp",
    imageAlt: "Entrance of Oleander Physio Clinic in Masaka, Kigali",
  },
  {
    title: "Community workshops",
    place: "The Gambia",
    description:
      "Practical sessions on safe lifting at work and football injury prevention, and outreach for people who cannot afford care.",
    image: "/images/clinic/gambia-cornerstone.webp",
    imageAlt: "The Cornerstone Center in Bakau, home of Oleander Physio Clinic in The Gambia",
  },
];

export const accessibleCareLine =
  "Oleander Physio Clinic keeps care accessible to the people who need it most. Contact your nearest clinic to discuss your care.";

// DRAFT answers: the clinic will confirm the final wording.
export const commonQuestions = [
  {
    question: "How much does a visit cost?",
    answer:
      "Fees depend on the care you need. Call or WhatsApp your nearest clinic and the team will explain the cost of your first visit before you book.",
  },
  {
    question: "Do you accept insurance?",
    answer:
      "Yes. In The Gambia we accept Central Bank of The Gambia and GamSwitch. In Rwanda, ask the clinic which insurers are currently accepted. You can also pay yourself.",
  },
  {
    question: "What should I bring?",
    answer:
      "Bring any doctor's letters, scan or X-ray reports, a list of the medicines you take, and your insurance card if you have one.",
  },
  {
    question: "How long does a first visit take?",
    answer:
      "Allow about an hour. This gives time for the assessment, your first treatment and a clear plan for what comes next.",
  },
] as const;

// DRAFT steps: the clinic will confirm the final wording.
export const firstVisitSteps = [
  {
    title: "We listen and assess",
    description:
      "Your physiotherapist asks about your pain, your health and your goals, then checks how you move.",
  },
  {
    title: "You get a plan",
    description:
      "Allow about an hour. You leave with a first treatment, clear advice and a plan for the next sessions.",
  },
  {
    title: "Come ready to move",
    description:
      "Wear loose, comfortable clothes and bring any reports, scans or medicines you take.",
  },
] as const;

export type TeamMember = {
  name: string;
  role: string;
  photo: string;
  clinics: ("gambia" | "rwanda")[];
};

export const teamMembers: TeamMember[] = [
  {
    name: "Muhammad Abubakar",
    role: "Lead physiotherapist",
    photo: "/images/team/muhammad-abubakar.webp",
    clinics: ["gambia"],
  },
  {
    name: "Binta Jaiteh",
    role: "Physiotherapy assistant",
    photo: "/images/team/binta-jaiteh.webp",
    clinics: ["gambia"],
  },
  {
    name: "Fateema Bah",
    role: "Physiotherapy assistant",
    photo: "/images/team/fateema-bah.webp",
    clinics: ["gambia"],
  },
  {
    name: "PT SIBO Erick",
    role: "Founder and managing director",
    photo: "/images/team/sibo-erick.webp",
    clinics: ["rwanda", "gambia"],
  },
];
