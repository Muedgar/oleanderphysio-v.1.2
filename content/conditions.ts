// Condition pages: short, plain-language pages for problems people search for.
// DRAFT text for the clinic to review before launch.

export type Condition = {
  slug: string;
  title: string;
  searchTitle: string;
  summary: string;
  whatItIs: string[];
  signs: string[];
  howWeHelp: string[];
  seeSoon: string;
  relatedServices: { label: string; href: string }[];
  videoId?: string;
};

const urgentLine =
  "Get urgent medical help straight away if pain follows a fall or accident, or comes with fever, numbness around the groin, loss of bladder or bowel control, or sudden weakness.";

export const conditions: Condition[] = [
  {
    slug: "low-back-pain",
    title: "Low back pain",
    searchTitle: "Low back pain treatment",
    summary:
      "Most low back pain is not caused by serious damage, and it usually improves with the right movement and advice.",
    whatItIs: [
      "Low back pain is pain, stiffness or aching between the bottom of the ribs and the top of the legs. It is one of the most common reasons people miss work.",
      "It often comes from strained muscles, stiff joints, long hours of sitting or heavy lifting. Stress and poor sleep can make it worse.",
    ],
    signs: [
      "Aching or stiffness in the lower back",
      "Pain when bending, lifting or sitting for long",
      "Pain that eases when you move around",
    ],
    howWeHelp: [
      "A full assessment to find what is driving your pain",
      "Hands-on treatment to ease pain and stiffness",
      "Exercises to build strength and confidence in your back",
      "Advice on lifting, sitting and staying active at work",
    ],
    seeSoon: urgentLine,
    relatedServices: [
      { label: "Orthopaedic Physiotherapy", href: "/services/#orthopaedic-physiotherapy" },
      { label: "Occupational Health and Ergonomics", href: "/services/#occupational-health-ergonomics" },
    ],
    videoId: "low-back-pain",
  },
  {
    slug: "sciatica",
    title: "Sciatica",
    searchTitle: "Sciatica treatment",
    summary:
      "Sciatica is pain that travels from the lower back down the leg. Physiotherapy helps most people recover without surgery.",
    whatItIs: [
      "Sciatica happens when the sciatic nerve, which runs from the lower back down each leg, is irritated or pressed, often by a bulging disc.",
      "It can also follow back surgery, when the right rehabilitation is needed to recover fully.",
    ],
    signs: [
      "Pain, burning or tingling running down one leg",
      "Numbness or weakness in the leg or foot",
      "Pain that is worse when sitting, coughing or bending",
    ],
    howWeHelp: [
      "Assessment of the back, nerves and leg strength",
      "Treatment and exercises to calm the nerve and ease pain",
      "A step-by-step programme back to normal activity",
      "Rehabilitation after back surgery",
    ],
    seeSoon: urgentLine,
    relatedServices: [
      { label: "Orthopaedic Physiotherapy", href: "/services/#orthopaedic-physiotherapy" },
      { label: "Neurological Physiotherapy", href: "/services/#neurological-physiotherapy" },
    ],
  },
  {
    slug: "knee-injuries",
    title: "Knee injuries",
    searchTitle: "Knee injury physiotherapy",
    summary:
      "From sprains to ligament and meniscus injuries, physiotherapy helps your knee heal, get strong and stay stable.",
    whatItIs: [
      "Knee injuries are common in sport and everyday life. They include sprained ligaments, torn meniscus (cartilage), tendon pain and pain around the kneecap.",
      "Some knee injuries need surgery. Good rehabilitation before and after surgery makes a big difference to the result.",
    ],
    signs: [
      "Swelling, pain or stiffness in the knee",
      "The knee clicking, locking or giving way",
      "Difficulty with stairs, squatting or running",
    ],
    howWeHelp: [
      "Assessment of the joint, ligaments and muscles",
      "Treatment to reduce pain and swelling",
      "Strength and balance training to protect the knee",
      "Full rehabilitation after knee surgery",
    ],
    seeSoon:
      "Get medical help straight away if you cannot put weight on the leg, the knee looks deformed, or it swells quickly after an injury.",
    relatedServices: [
      { label: "Sports Physiotherapy", href: "/services/#sports-physiotherapy" },
      { label: "Orthopaedic Physiotherapy", href: "/services/#orthopaedic-physiotherapy" },
    ],
    videoId: "knee-pain",
  },
  {
    slug: "sports-injuries",
    title: "Sports injuries",
    searchTitle: "Sports injury physiotherapy",
    summary:
      "Get back to training and competition safely, with care from physiotherapists who work with players and athletes.",
    whatItIs: [
      "Sports injuries include muscle strains, ligament sprains, tendon pain and overuse injuries from training.",
      "Returning too early can lead to the same injury again. A clear plan helps you return at the right time.",
    ],
    signs: [
      "Pain during or after training",
      "Swelling, bruising or loss of movement",
      "Weakness or reduced performance",
    ],
    howWeHelp: [
      "Injury assessment and treatment",
      "A step-by-step return-to-play programme",
      "Strength, conditioning and injury prevention",
      "Support for teams, academies and coaches",
    ],
    seeSoon:
      "Get medical help straight away after a head injury, a suspected fracture or dislocation, or an injury you cannot put weight on.",
    relatedServices: [
      { label: "Sports Physiotherapy", href: "/services/#sports-physiotherapy" },
      { label: "Exercise Therapy and Fitness Conditioning", href: "/services/#exercise-therapy-fitness-conditioning" },
    ],
    videoId: "agility-drills",
  },
  {
    slug: "stroke-recovery",
    title: "Stroke recovery",
    searchTitle: "Stroke rehabilitation",
    summary:
      "Rehabilitation after a stroke helps people regain movement, balance and independence in daily life.",
    whatItIs: [
      "A stroke can affect movement, balance, speech and daily tasks, often on one side of the body.",
      "Recovery continues for months after a stroke. Starting rehabilitation early and keeping it going makes a real difference.",
    ],
    signs: [
      "Weakness or stiffness in an arm or leg",
      "Difficulty walking, balancing or getting up",
      "Needing help with daily tasks",
    ],
    howWeHelp: [
      "Assessment of movement, strength and balance",
      "Exercises to improve walking, arm use and balance",
      "Advice and training for family and carers",
      "Guidance on walking aids and safety at home",
    ],
    seeSoon:
      "A new stroke is an emergency. If someone's face drops, an arm is weak or speech is slurred, get emergency help straight away.",
    relatedServices: [
      { label: "Neurological Physiotherapy", href: "/services/#neurological-physiotherapy" },
      { label: "Geriatric Physiotherapy", href: "/services/#geriatric-physiotherapy" },
    ],
  },
  {
    slug: "tech-neck",
    title: "Tech neck and neck pain",
    searchTitle: "Neck pain physiotherapy",
    summary:
      "Long hours looking down at phones and laptops strain the neck. Simple changes and the right exercises help.",
    whatItIs: [
      "Tech neck is neck and upper back pain from spending long periods with the head bent forward over a screen.",
      "It is common in office workers and students, and often comes with headaches and tight shoulders.",
    ],
    signs: [
      "Aching neck and shoulders",
      "Headaches after screen time",
      "Stiffness when turning the head",
    ],
    howWeHelp: [
      "Assessment of posture, neck movement and workstation habits",
      "Treatment to ease pain and stiffness",
      "Exercises to strengthen the neck and upper back",
      "Workstation advice for staff and employers",
    ],
    seeSoon:
      "Get medical help straight away if neck pain follows an accident, or comes with fever, severe headache, or numbness or weakness in the arms.",
    relatedServices: [
      { label: "Occupational Health and Ergonomics", href: "/services/#occupational-health-ergonomics" },
      { label: "Orthopaedic Physiotherapy", href: "/services/#orthopaedic-physiotherapy" },
    ],
    videoId: "tech-neck",
  },
];

export function getCondition(slug: string) {
  return conditions.find((condition) => condition.slug === slug);
}
