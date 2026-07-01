import {
  Baby,
  Brain,
  CircleUserRound,
  Clock,
  Flower2,
  GraduationCap,
  HeartHandshake,
  Hospital,
  Leaf,
  MapPin,
  MonitorCheck,
  Phone,
  ShieldPlus,
  Sparkles,
  Star,
  Stethoscope,
  UsersRound,
  Waves,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type TreatmentCategory = {
  id: string;
  title: string;
  shortDescription: string;
  image: string;
  icon: LucideIcon;
  accentColor: "purple" | "green";
  services: string[];
  modal: {
    title: string;
    subtitle: string;
    heroImage: string;
    conditions: string[];
    approach: string[];
    benefits: string[];
    whatsappMessage: string;
  };
};

export const assets = {
  logo: "/assets/logo-banyan-transparent.png",
  heroDesktop: "/assets/hero-banyan-desktop.png",
  heroMobile: "/assets/hero-banyan-mobile.png",
  doctor: "/assets/doctor-placeholder.png",
};

export const siteSettings = {
  businessName: "Sri Genetic Homeopathy",
  tagline: "Strengthening Health Naturally",
  footerPhilosophy: "Supporting Wellness. Inspiring Confidence.",
  phoneNumber: "+91 92465 48845",
  whatsappNumber: "+91 92465 48845",
  email: "TBD",
  address: "2-4-532 Nallagutta, Ramgopalpet, Mahatma Gandhi Rd, near Sri Chaitanya School, Ranigunj",
  city: "Hyderabad, Telangana 500003",
  googleMapLink:
    "https://www.google.com/maps/search/?api=1&query=Sri+Genetic+Homeopathy%2C+2-4-532+Nallagutta%2C+Ramgopalpet%2C+Mahatma+Gandhi+Rd%2C+Ranigunj%2C+Hyderabad%2C+Telangana+500003",
  daysOpen: "TBD",
  timings: {
    morning: "11:00 AM - 3:00 PM",
    evening: "7:00 PM - 10:00 PM",
  },
};

export const navigation = [
  { id: "home", label: "Home", target: "home" },
  { id: "doctor", label: "Meet Dr. Rao", target: "meet-dr-rao" },
  { id: "treatments", label: "Treatments", target: "treatments" },
  { id: "approach", label: "Our Approach", target: "approach" },
  { id: "reviews", label: "Reviews", target: "reviews" },
  { id: "contact", label: "Contact", target: "contact" },
];

export const doctor = {
  name: "Dr. Y. R. Mallikarjun Rao",
  qualification: "BHMS",
  experience: "25+",
  patientsSupported: "50000+",
  image: assets.doctor,
  summary:
    "Dr. Y. R. Mallikarjun Rao has been practicing homeopathy for more than 25 years and has supported thousands of patients through a positive, patient-focused approach.",
  biography: "TBD",
  philosophy:
    "Understanding each patient as a whole person and supporting long-term wellbeing through personalized homeopathic care.",
};

export const trustItems = [
  { label: "BHMS Qualified Practitioner", icon: GraduationCap },
  { label: "Online Consultation Available", icon: MonitorCheck },
  { label: "Google Rating", value: "4.9", icon: Star },
  { label: "Patient Reviews", value: "Positive", icon: HeartHandshake },
];

export const treatmentCategories: TreatmentCategory[] = [
  {
    id: "children-health",
    title: "Children's Health",
    shortDescription: "Growth, immunity, behaviour, concentration and development support.",
    image: "/assets/treatment-children-health.png",
    icon: Baby,
    accentColor: "green",
    services: ["Improve Immunity", "Growth & Development Support", "Teenage Issues", "Emotional Wellbeing Support"],
    modal: {
      title: "Children's Health",
      subtitle: "Gentle care for growing children and developing teens.",
      heroImage: "/assets/treatment-children-health.png",
      conditions: ["Improve Immunity", "Growth & Development Support", "Teenage Issues", "Emotional Wellbeing Support"],
      approach: ["Listen to family concerns", "Understand growth, routine and temperament", "Support long-term wellness"],
      benefits: ["Individual attention", "Family-focused care", "Positive treatment approach", "Development support"],
      whatsappMessage: "Hello Doctor, I want to ask about Children's Health consultation.",
    },
  },
  {
    id: "womens-hormonal-health",
    title: "Women's & Hormonal Health",
    shortDescription: "Hormonal balance, menstrual concerns, PCOS, pregnancy support and wellness.",
    image: "/assets/treatment-womens-hormonal-health.png",
    icon: Flower2,
    accentColor: "purple",
    services: ["Hormonal Problems", "Pregnancy Related Support", "Constitutional Therapy", "Wellness Support"],
    modal: {
      title: "Women's & Hormonal Health",
      subtitle: "Balanced hormones. Better health. Happier you.",
      heroImage: "/assets/treatment-womens-hormonal-health.png",
      conditions: ["Hormonal Problems", "Pregnancy Related Support", "Constitutional Therapy", "Wellness Support"],
      approach: ["Understand symptoms and history", "Review lifestyle and emotional factors", "Recommend supportive homeopathic care"],
      benefits: ["Individual attention", "Positive treatment approach", "Long-term wellness focus", "Gentle and natural care"],
      whatsappMessage: "Hello Doctor, I want to ask about Women's & Hormonal Health consultation.",
    },
  },
  {
    id: "autoimmune-support",
    title: "Autoimmune Support",
    shortDescription: "Support for chronic and autoimmune conditions naturally.",
    image: "/assets/treatment-autoimmune-support.png",
    icon: ShieldPlus,
    accentColor: "green",
    services: ["Autoimmune Disease Support", "Constitutional Therapy", "Long-Term Wellness Support"],
    modal: {
      title: "Autoimmune Support",
      subtitle: "Constitutional support for chronic wellness concerns.",
      heroImage: "/assets/treatment-autoimmune-support.png",
      conditions: ["Autoimmune Disease Support", "Constitutional Therapy", "Long-Term Wellness Support"],
      approach: ["Review health history", "Understand the whole person", "Support resilience and balance"],
      benefits: ["Root-cause orientation", "Long-term support", "Whole-person care", "Encouraging follow-up"],
      whatsappMessage: "Hello Doctor, I want to ask about Autoimmune Support consultation.",
    },
  },
  {
    id: "mental-emotional-wellbeing",
    title: "Mental & Emotional Wellbeing",
    shortDescription: "Stress, anxiety, depression, mood changes and emotional balance.",
    image: "/assets/treatment-mental-emotional-wellbeing.png",
    icon: Brain,
    accentColor: "purple",
    services: ["Mood Support", "Emotional Wellbeing", "Teenage Emotional Issues", "Positive Treatment Approach"],
    modal: {
      title: "Mental & Emotional Wellbeing",
      subtitle: "Supportive care for emotional balance and confidence.",
      heroImage: "/assets/treatment-mental-emotional-wellbeing.png",
      conditions: ["Mood Support", "Emotional Wellbeing", "Teenage Emotional Issues", "Positive Treatment Approach"],
      approach: ["Listen with care", "Understand triggers and patterns", "Support emotional wellbeing"],
      benefits: ["Compassionate consultation", "Positive outlook", "Personalized support", "Lifestyle-aware care"],
      whatsappMessage: "Hello Doctor, I want to ask about Mental & Emotional Wellbeing consultation.",
    },
  },
  {
    id: "skin-health",
    title: "Skin Health",
    shortDescription: "Psoriasis, eczema, acne, allergies and other skin concerns.",
    image: "/assets/treatment-skin-health.png",
    icon: Sparkles,
    accentColor: "green",
    services: ["Psoriasis", "Skin Problems", "Non-Healing Ulcers"],
    modal: {
      title: "Skin Health",
      subtitle: "Care for recurring skin concerns and long-term comfort.",
      heroImage: "/assets/treatment-skin-health.png",
      conditions: ["Psoriasis", "Skin Problems", "Non-Healing Ulcers"],
      approach: ["Review visible symptoms", "Understand diet, stress and routines", "Support healthier skin over time"],
      benefits: ["Focused skin support", "Constitutional care", "Gentle approach", "Long-term wellness focus"],
      whatsappMessage: "Hello Doctor, I want to ask about Skin Health consultation.",
    },
  },
  {
    id: "diabetes-neuropathy",
    title: "Diabetes & Neuropathy Support",
    shortDescription: "Diabetes management, neuropathy and complication support.",
    image: "/assets/treatment-diabetes-neuropathy.jpg",
    icon: Waves,
    accentColor: "purple",
    services: ["Diabetic Neuropathy", "Diabetic Complications", "Non-Healing Ulcers"],
    modal: {
      title: "Diabetes & Neuropathy Support",
      subtitle: "Support for diabetic complications and nerve-related concerns.",
      heroImage: "/assets/treatment-diabetes-neuropathy.jpg",
      conditions: ["Diabetic Neuropathy", "Diabetic Complications", "Non-Healing Ulcers"],
      approach: ["Understand medical history", "Review symptoms and complications", "Support ongoing care"],
      benefits: ["Patient-focused support", "Long-term monitoring", "Gentle care", "Wellness encouragement"],
      whatsappMessage: "Hello Doctor, I want to ask about Diabetes & Neuropathy Support consultation.",
    },
  },
];

export const approachSteps = [
  { title: "Listen", text: "We listen carefully to understand your symptoms, concerns, lifestyle and medical history.", icon: Leaf },
  { title: "Understand", text: "We look beyond symptoms to understand the whole person - physical, emotional and lifestyle factors.", icon: CircleUserRound },
  { title: "Support", text: "We support long-term wellbeing by strengthening health naturally and inspiring confidence.", icon: HeartHandshake },
];

export const clinicBenefits = [
  { title: "Positive Treatment Approach", text: "Every patient deserves encouragement and a positive outlook towards better health.", icon: HeartHandshake },
  { title: "Individual Attention", text: "Every consultation begins with listening and understanding your unique concerns.", icon: CircleUserRound },
  { title: "Online & In-Clinic Consultations", text: "Flexible and convenient access to care wherever you are.", icon: MonitorCheck },
  { title: "Focus on Long-Term Wellbeing", text: "Supporting overall health, resilience and confidence for a better tomorrow.", icon: Flower2 },
];

export const testimonials = [
  {
    rating: 5,
    quote: "Excellent treatment for thyroid",
    author: "Shiv Kumar",
    treatment: "Google Review",
  },
  {
    rating: 5,
    quote: "Exceptional doctor",
    author: "Venkata Sunil Kakani",
    treatment: "Google Review",
  },
  {
    rating: 5,
    quote: "No1 Homeopathic Doctor",
    author: "Nitish Kumar",
    treatment: "Google Review",
  },
];

export const contactCards = [
  { title: "Visit Our Clinic", text: `${siteSettings.address}, ${siteSettings.city}`, icon: MapPin },
  { title: "Consultation Hours", text: `${siteSettings.timings.morning}\n${siteSettings.timings.evening}`, icon: Clock },
  { title: "Get in Touch", text: `Call: ${siteSettings.phoneNumber}\nWhatsApp: ${siteSettings.whatsappNumber}`, icon: Phone },
  { title: "Consultation Options", text: "In-Clinic Consultation\nOnline Consultation", icon: Stethoscope },
];
