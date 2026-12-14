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
    "Oleander was founded by PT SIBO Erick, a physiotherapist with a vision for accessible rehabilitation across Africa.",
} as const;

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

// Add the three client quotes from the workplace health brochure here,
// word for word, credited by role only, e.g.
// { quote: "…", credit: "Client, national financial institution" },
export const clientTestimonials: Testimonial[] = [];

export const testimonials: Testimonial[] = [
  featuredTestimonial,
  ...clientTestimonials,
];

export type PatientStory = {
  title: string;
  body: string;
  videoUrl?: string;
  /** Set to true once the patient's written consent is on file. */
  consentOnFile: boolean;
};

export const patientStories: PatientStory[] = [
  {
    title: "Back to normal after spinal surgery",
    body: "A patient with sciatica had a lumbar discectomy. After surgery, he couldn't find a place for rehabilitation, and his pain began to return. At Oleander, he followed a structured physiotherapy programme. His pain settled, and today he is back to his normal life.",
    videoUrl: "https://vt.tiktok.com/ZSsT4MDbK/",
    consentOnFile: false,
  },
  {
    title: "Pain-free after knee surgery",
    body: "After a partial meniscectomy and two months of rehabilitation in Dubai, a patient completed three more months of full rehabilitation at Oleander. He is now back to normal activity, with no pain.",
    videoUrl: "https://vt.tiktok.com/ZSsT4KUnE/",
    consentOnFile: false,
  },
  {
    title: "Filling a gap in The Gambia",
    body: "As one of the first physiotherapy clinics in The Gambia, Oleander has treated many people who had nowhere else to turn, from adults with long-standing low back pain to children whose conditions were first identified at our clinic. Paediatric physiotherapy is still a scarce service, and we are working to make it available to every family who needs it.",
    // No individual patient in this story, so no consent is needed.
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
};

export const communityActivities: CommunityActivity[] = [
  {
    title: "School health talk",
    place: "Rwanda",
    // DRAFT caption: the clinic to confirm the event details.
    description:
      "Our team visited a school to talk with pupils and teachers about healthy movement.",
    image: "/images/community/school-talk-3.webp",
    imageAlt:
      "Oleander physiotherapist speaking to pupils at a school assembly in Rwanda",
  },
  {
    title: "Physiotherapy health talk at Umuganda",
    place: "Rwanda, December 2026",
    description:
      "A community health talk during Umuganda on pain, movement and when to see a physiotherapist.",
  },
  {
    title: "Free consultations for neighbours",
    place: "Masaka, Kigali",
    description:
      "From time to time the Rwanda clinic opens its doors for free consultations for people living nearby.",
  },
  {
    title: "Community workshops",
    place: "The Gambia",
    description:
      "Practical sessions on safe lifting at work and football injury prevention for players and coaches.",
  },
];

export const accessibleCareLine =
  "Oleander keeps care accessible to the people who need it most. Contact your nearest clinic to discuss your care.";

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

export const clinicVideo = {
  // Add the clinic video file or YouTube link here when it is ready.
  src: "",
  poster: "/images/clinic/hallway-2.webp",
};

export type EducationVideo = {
  id: string;
  title: string;
  description: string;
  sources: { language: "English" | "Kinyarwanda"; src: string; poster: string }[];
};

export const educationVideos: EducationVideo[] = [
  {
    id: "low-back-pain",
    title: "Low back pain",
    description:
      "Why low back pain happens, what helps, and when to see a physiotherapist.",
    sources: [
      {
        language: "English",
        src: "/videos/low-back-pain-en.mp4",
        poster: "/images/videos/low-back-pain-en.jpg",
      },
      {
        language: "Kinyarwanda",
        src: "/videos/low-back-pain-rw.mp4",
        poster: "/images/videos/low-back-pain-rw.jpg",
      },
    ],
  },
  {
    id: "tech-neck",
    title: "Tech neck",
    description:
      "How long hours looking down at a phone or laptop strain your neck, and simple ways to ease it.",
    sources: [
      {
        language: "English",
        src: "/videos/tech-neck-en.mp4",
        poster: "/images/videos/tech-neck-en.jpg",
      },
      {
        language: "Kinyarwanda",
        src: "/videos/tech-neck-rw.mp4",
        poster: "/images/videos/tech-neck-rw.jpg",
      },
    ],
  },
];

export function getEducationVideo(id: string) {
  return educationVideos.find((video) => video.id === id);
}

export type TeamMember = { name: string; role: string; photo?: string };

// Not shown for now. Add people here later and the About page shows a team section.
export const teamMembers: TeamMember[] = [];
