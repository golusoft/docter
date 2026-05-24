export const SITE = {
  name: "Sheikhpura Children's Hospital",
  shortName: "SCH",
  tagline: "Trusted Child Healthcare in Sheikhpura",
  description:
    "Sheikhpura Children's Hospital is a premium 24x7 pediatric care center in Sheikhpura, Bihar. Trusted by parents for newborn care, vaccination, child emergency, and growth monitoring.",
  url: "https://sheikhpura-childrens-hospital.vercel.app",
  ogImage: "/og-image.svg",
  category: "Child Health Care Center",
  rating: 5.0,
  reviewCount: 3,
  established: 2014,
  // Contact
  phone: "+91 90023 58479",
  phoneHref: "tel:+919002358479",
  whatsapp: "919002358479",
  whatsappHref: "https://wa.me/919002358479",
  email: "care@sheikhpurachildrenshospital.in",
  // Address
  addressLine1: "Dallu Chowk Road, Bhojdih",
  addressLine2: "Sheikhpura, Bihar 811105",
  addressFull:
    "Dallu Chowk Road, Bhojdih, Sheikhpura, Bihar 811105, India",
  // Maps
  mapEmbed:
    "https://www.google.com/maps?q=Sheikhpura,+Bihar+811105&hl=en&z=14&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Sheikhpura+Children%27s+Hospital+Dallu+Chowk+Road+Bhojdih+Sheikhpura+Bihar+811105",
  // Hours
  hours: "Open 24 Hours - 7 Days a Week",
  // Socials (placeholders)
  socials: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    twitter: "https://twitter.com/",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Doctors", href: "/doctors" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
] as const;

export const SEO_KEYWORDS = [
  "Best Child Hospital in Sheikhpura",
  "Pediatric Doctor Sheikhpura",
  "Children's Hospital Bihar",
  "Child Specialist Near Me",
  "Emergency Child Care Sheikhpura",
  "Sheikhpura Pediatrician",
  "Newborn Care Bihar",
  "Vaccination Sheikhpura",
  "24x7 Child Hospital Sheikhpura",
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: string;
  highlights: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "pediatric-consultation",
    title: "Pediatric Consultation",
    short: "Compassionate, expert child consultations.",
    description:
      "Comprehensive pediatric checkups by experienced child specialists with a child-friendly environment and personalized care plans.",
    icon: "Stethoscope",
    highlights: [
      "Detailed health assessment",
      "Personalized treatment plan",
      "Friendly, calm atmosphere",
      "Parent counselling included",
    ],
  },
  {
    slug: "vaccination",
    title: "Vaccination Program",
    short: "Complete IAP-recommended immunization schedule.",
    description:
      "Safe and timely vaccinations following the latest IAP (Indian Academy of Pediatrics) immunization schedule, with reminders for every dose.",
    icon: "Syringe",
    highlights: [
      "All routine & optional vaccines",
      "Cold-chain maintained vaccines",
      "Free reminder service",
      "Digital vaccination card",
    ],
  },
  {
    slug: "child-emergency-care",
    title: "Child Emergency Care",
    short: "24x7 pediatric emergency response.",
    description:
      "Round-the-clock emergency care for children with rapid response, on-site pediatrician, oxygen support, and nebulization facility.",
    icon: "Siren",
    highlights: [
      "24x7 doctor availability",
      "Emergency triage room",
      "Oxygen & nebulizer support",
      "Quick referral network",
    ],
  },
  {
    slug: "newborn-care",
    title: "Newborn Care",
    short: "Specialized care for the first 28 days.",
    description:
      "Dedicated newborn care including jaundice phototherapy, breastfeeding support, and routine newborn checkups in a sterile environment.",
    icon: "Baby",
    highlights: [
      "Jaundice phototherapy",
      "Lactation guidance",
      "Newborn screening",
      "Sterile, infection-free zone",
    ],
  },
  {
    slug: "nutrition-guidance",
    title: "Nutrition Guidance",
    short: "Healthy eating for healthy growth.",
    description:
      "Age-appropriate diet plans, weaning guidance, and nutritional counselling to support every stage of your child's development.",
    icon: "Apple",
    highlights: [
      "Age-wise diet charts",
      "Weaning food guidance",
      "Picky-eater solutions",
      "Iron & calcium plans",
    ],
  },
  {
    slug: "fever-treatment",
    title: "Fever & Infection Treatment",
    short: "Same-day relief for fever & infections.",
    description:
      "Quick diagnosis and evidence-based treatment for viral fevers, infections, cough, cold, and seasonal illnesses in children.",
    icon: "Thermometer",
    highlights: [
      "Same-day appointments",
      "On-site diagnostic support",
      "Antibiotic stewardship",
      "Home-care advice",
    ],
  },
  {
    slug: "growth-monitoring",
    title: "Growth Monitoring",
    short: "Track every milestone with confidence.",
    description:
      "Regular height, weight, and developmental milestone tracking using WHO growth charts, with early intervention when needed.",
    icon: "TrendingUp",
    highlights: [
      "WHO growth charts",
      "Milestone tracking",
      "Early intervention",
      "Digital growth records",
    ],
  },
];

export type Doctor = {
  slug: string;
  name: string;
  title: string;
  specialization: string;
  experience: string;
  qualifications: string[];
  image: string;
  bio: string;
};

export const DOCTORS: Doctor[] = [
  {
    slug: "dr-ananya-prasad",
    name: "Dr. Ananya Prasad",
    title: "Senior Pediatrician & Hospital Director",
    specialization: "General Pediatrics & Adolescent Care",
    experience: "18+ Years",
    qualifications: ["MBBS", "MD (Pediatrics)", "Fellow IAP"],
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80",
    bio: "Dr. Ananya leads the hospital with a calm, evidence-based approach. She has cared for thousands of children across Sheikhpura and Bihar, and is known for her warm bedside manner.",
  },
  {
    slug: "dr-rohan-mehta",
    name: "Dr. Rohan Mehta",
    title: "Consultant Neonatologist",
    specialization: "Newborn & NICU Care",
    experience: "12+ Years",
    qualifications: ["MBBS", "DCH", "DNB (Neonatology)"],
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=80",
    bio: "Dr. Rohan specializes in the critical first month of a baby's life, with extensive experience in jaundice management, premature care, and breastfeeding support.",
  },
  {
    slug: "dr-priya-singh",
    name: "Dr. Priya Singh",
    title: "Consultant Pediatrician",
    specialization: "Pediatric Infections & Vaccinations",
    experience: "9+ Years",
    qualifications: ["MBBS", "MD (Pediatrics)"],
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=80",
    bio: "Dr. Priya runs the immunization clinic and specializes in childhood infections, fevers, and seasonal illnesses with a calm, child-friendly approach.",
  },
  {
    slug: "dr-arjun-kumar",
    name: "Dr. Arjun Kumar",
    title: "Pediatric Emergency Physician",
    specialization: "Emergency & Critical Care",
    experience: "10+ Years",
    qualifications: ["MBBS", "MD", "Fellowship in PEM"],
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=80",
    bio: "Dr. Arjun heads our 24x7 emergency department, trained in pediatric advanced life support and rapid stabilization of critically ill children.",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sunita Devi",
    role: "Mother of a 2-year-old",
    quote:
      "When my son had a high fever at midnight, the doctor was available immediately. The care, calmness and explanation made me feel like family. I will always trust them.",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Rakesh Sharma",
    role: "Father of a newborn",
    quote:
      "From day one of my daughter's life, the hospital guided us with vaccinations, feeding, and monitoring. They treat every child like their own.",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Anjali Verma",
    role: "Mother of two",
    quote:
      "Clean facility, excellent doctors and a child-friendly atmosphere. My kids actually feel comfortable visiting the hospital - that says everything.",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Mohammad Imran",
    role: "Father of a 5-year-old",
    quote:
      "The emergency team saved my child during a severe asthma attack. Quick, professional and deeply compassionate. Forever grateful to this hospital.",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Pooja Kumari",
    role: "Mother of a 6-month-old",
    quote:
      "The vaccination clinic is so well organized. Reminders, digital records, and a doctor who explains every dose. Truly modern pediatric care in Sheikhpura.",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    name: "Vikram Yadav",
    role: "Father of a 3-year-old",
    quote:
      "I have visited many hospitals in Bihar, but the warmth, cleanliness, and professionalism here is on another level. Highly recommended for every parent.",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
  },
];

export const FAQS = [
  {
    q: "Are doctors available 24x7 for emergencies?",
    a: "Yes. Sheikhpura Children's Hospital operates 24 hours, 7 days a week. A pediatrician is always on duty for emergencies, and our emergency room is fully equipped for critical care.",
  },
  {
    q: "Do you follow the IAP vaccination schedule?",
    a: "Absolutely. We strictly follow the latest IAP (Indian Academy of Pediatrics) immunization schedule and provide a digital vaccination card with free dose reminders.",
  },
  {
    q: "How can I book an appointment?",
    a: "You can book online via our appointment form, call us at +91 90023 58479, or message us on WhatsApp. Walk-ins are also welcome 24x7.",
  },
  {
    q: "Is the hospital child-friendly?",
    a: "Yes. Our entire hospital is designed around children - bright, calm interiors, child-themed walls, gentle staff, and dedicated play-friendly waiting areas.",
  },
  {
    q: "Do you provide newborn and NICU support?",
    a: "We provide specialized newborn care including jaundice phototherapy, lactation guidance, and routine newborn checkups. Critical NICU cases are handled in coordination with our referral network.",
  },
  {
    q: "What payment options are available?",
    a: "We accept cash, UPI, all major debit/credit cards, and offer transparent pricing for every consultation and procedure.",
  },
];

export const STATS = [
  { value: 18000, suffix: "+", label: "Happy Children Treated" },
  { value: 12, suffix: "+", label: "Years of Trust" },
  { value: 24, suffix: "x7", label: "Emergency Availability" },
  { value: 5.0, suffix: "★", label: "Parent Rating", decimals: 1 },
];

export const WHY_CHOOSE_US = [
  {
    icon: "ShieldCheck",
    title: "Trusted Pediatric Specialists",
    text: "Senior child specialists with 10-18+ years of dedicated pediatric experience.",
  },
  {
    icon: "Clock",
    title: "24x7 Emergency Care",
    text: "Doctors and nurses on duty round-the-clock for any pediatric emergency.",
  },
  {
    icon: "HeartHandshake",
    title: "Compassionate Family Care",
    text: "We treat every child like our own - with warmth, patience, and complete transparency.",
  },
  {
    icon: "Sparkles",
    title: "Modern, Sterile Facility",
    text: "Clean, well-maintained, child-friendly environment with strict infection control.",
  },
  {
    icon: "Stethoscope",
    title: "Evidence-Based Treatment",
    text: "Latest pediatric protocols, IAP-recommended vaccines, and antibiotic stewardship.",
  },
  {
    icon: "Smile",
    title: "Child-Friendly Atmosphere",
    text: "Bright interiors, gentle staff, and play-friendly waiting areas children actually love.",
  },
];
