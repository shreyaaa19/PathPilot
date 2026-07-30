/**
 * Demonstration content for the landing page only. Full career and
 * education datasets (120+ careers, 100+ paths) are introduced in Phase 3
 * (recommendation engine) and Phase 4 (explorers). Everything here is
 * clearly sample/demo data, not sourced statistics.
 */
import type { LucideIcon } from "lucide-react";
import {
  Cpu,
  Stethoscope,
  FlaskConical,
  LineChart,
  Briefcase,
  BookOpen,
  Scale,
  Palette,
  Sprout,
  Plane,
  UtensilsCrossed,
  Landmark,
  Shield,
  Wrench,
  Rocket,
  Sparkles,
} from "lucide-react";

export interface PathwayCategoryPreview {
  name: string;
  description: string;
  icon: LucideIcon;
  sampleCareerCount: number;
}

export const PATHWAY_CATEGORIES: PathwayCategoryPreview[] = [
  { name: "Engineering & Technology", description: "Build, design, and scale the systems around us", icon: Cpu, sampleCareerCount: 24 },
  { name: "Medical & Healthcare", description: "Diagnose, treat, and care for patients", icon: Stethoscope, sampleCareerCount: 20 },
  { name: "Science & Research", description: "Investigate, experiment, and discover", icon: FlaskConical, sampleCareerCount: 14 },
  { name: "Commerce & Finance", description: "Manage money, markets, and risk", icon: LineChart, sampleCareerCount: 16 },
  { name: "Management & Business", description: "Lead teams and grow organisations", icon: Briefcase, sampleCareerCount: 15 },
  { name: "Arts & Humanities", description: "Study people, culture, and ideas", icon: BookOpen, sampleCareerCount: 12 },
  { name: "Law", description: "Interpret and argue the rules that govern us", icon: Scale, sampleCareerCount: 8 },
  { name: "Design & Creative Careers", description: "Shape how things look, feel, and work", icon: Palette, sampleCareerCount: 14 },
  { name: "Agriculture & Environment", description: "Grow, sustain, and protect natural resources", icon: Sprout, sampleCareerCount: 10 },
  { name: "Aviation & Maritime", description: "Move people and cargo through sky and sea", icon: Plane, sampleCareerCount: 8 },
  { name: "Hospitality & Tourism", description: "Design experiences people remember", icon: UtensilsCrossed, sampleCareerCount: 9 },
  { name: "Government Services", description: "Serve the public through civil institutions", icon: Landmark, sampleCareerCount: 11 },
  { name: "Defence", description: "Protect and serve through uniformed services", icon: Shield, sampleCareerCount: 7 },
  { name: "Vocational & Skilled Trades", description: "Hands-on skills the world always needs", icon: Wrench, sampleCareerCount: 16 },
  { name: "Entrepreneurship", description: "Build something of your own", icon: Rocket, sampleCareerCount: 6 },
  { name: "Emerging Careers", description: "Roles being defined right now", icon: Sparkles, sampleCareerCount: 9 },
];

export interface FeaturedCareerPreview {
  role: string;
  matchExample: number;
  educationRoute: string;
  demand: "Strong outlook" | "Stable outlook" | "Emerging opportunity";
  salaryRange: string;
  skills: string[];
}

export const FEATURED_CAREERS: FeaturedCareerPreview[] = [
  {
    role: "Software Developer",
    matchExample: 92,
    educationRoute: "B.Tech CSE or BCA → MCA",
    demand: "Strong outlook",
    salaryRange: "₹4L – ₹28L / yr",
    skills: ["Programming", "Problem solving", "Systems thinking"],
  },
  {
    role: "Clinical Psychologist",
    matchExample: 88,
    educationRoute: "B.Sc/B.A Psychology → M.Sc/M.Phil Clinical Psych",
    demand: "Strong outlook",
    salaryRange: "₹3.5L – ₹18L / yr",
    skills: ["Empathy", "Active listening", "Assessment"],
  },
  {
    role: "UI/UX Designer",
    matchExample: 85,
    educationRoute: "Design degree or portfolio + certification",
    demand: "Strong outlook",
    salaryRange: "₹3.8L – ₹22L / yr",
    skills: ["Visual thinking", "Research", "Prototyping"],
  },
  {
    role: "Chartered Accountant",
    matchExample: 81,
    educationRoute: "B.Com → CA Foundation, Inter, Final",
    demand: "Stable outlook",
    salaryRange: "₹6L – ₹30L / yr",
    skills: ["Numerical accuracy", "Discipline", "Regulation"],
  },
  {
    role: "Environmental Scientist",
    matchExample: 79,
    educationRoute: "B.Sc Environmental Science → M.Sc",
    demand: "Emerging opportunity",
    salaryRange: "₹3L – ₹14L / yr",
    skills: ["Field research", "Data analysis", "Sustainability"],
  },
  {
    role: "Civil Services Officer",
    matchExample: 76,
    educationRoute: "Any degree → UPSC / State PSC",
    demand: "Stable outlook",
    salaryRange: "₹6L – ₹20L / yr",
    skills: ["Leadership", "Public administration", "Analytical writing"],
  },
];

export const TRUST_STATS = [
  { label: "Education pathways covered", value: "100+" },
  { label: "Career roles covered", value: "120+" },
  { label: "Assessment dimensions", value: "13" },
  { label: "Alternative routes mapped", value: "40+" },
];

export const HOW_IT_WORKS = [
  {
    title: "Tell us about yourself",
    description: "Share your academic background, location, budget, and preferences in a guided onboarding flow.",
  },
  {
    title: "Complete the assessment",
    description: "Answer interest, aptitude, personality, and career-value questions — adaptive to your earlier answers.",
  },
  {
    title: "Explore recommended pathways",
    description: "Review a transparent, weighted match with the reasoning behind every recommendation.",
  },
  {
    title: "Build your personal roadmap",
    description: "Turn a chosen path into a step-by-step plan of exams, skills, and applications.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Ananya R.",
    context: "Class 12 student, Science stream",
    quote: "Seeing four different routes to the same career made switching streams feel a lot less scary.",
  },
  {
    name: "Vivek M.",
    context: "Diploma graduate, Mechanical",
    quote: "I didn't know lateral entry into engineering was even an option until the roadmap laid it out.",
  },
  {
    name: "Fathima S.",
    context: "Class 10 student",
    quote: "The stream comparison after the assessment finally made the Science vs Commerce choice clear.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "How do the recommendations work?",
    answer:
      "PathPilot scores each pathway against your interests, aptitude, personality, academic eligibility, budget, and preferences using a transparent weighted model — every match shows the reasons behind it.",
  },
  {
    question: "Does the assessment guarantee a career outcome?",
    answer:
      "No. Results are informational guidance based on your inputs and a scoring model, not a guaranteed prediction. Outcomes depend on many factors outside the assessment.",
  },
  {
    question: "Are all streams and education levels supported?",
    answer:
      "Yes — onboarding adapts to Class 10, Class 12 (any stream), diploma, undergraduate, and postgraduate starting points, with follow-up questions specific to each.",
  },
  {
    question: "Are vocational and skilled-trade options included?",
    answer:
      "Yes. Vocational, ITI, polytechnic, and skilled-trade pathways sit alongside academic degrees as first-class recommendations, not an afterthought.",
  },
  {
    question: "How are salary ranges calculated?",
    answer:
      "Salary figures are approximate, regionally labelled demonstration ranges meant to show relative scale — not verified real-time market data.",
  },
  {
    question: "Does my saved data stay private?",
    answer:
      "Your profile, assessments, bookmarks, and roadmap are stored in your browser's local storage on your device — nothing is uploaded to a server in this version.",
  },
];

export const ALTERNATIVE_ROUTE_DEMO = {
  career: "Software Developer",
  routes: [
    { label: "Class 12 Science (Maths)", chain: ["Class 12 Science + Maths", "B.Tech CSE", "Internship", "Software Developer"] },
    { label: "Class 12 Any Stream", chain: ["Class 12 Any Stream", "BCA", "MCA or portfolio", "Software Developer"] },
    { label: "Diploma route", chain: ["Diploma in Computer Engg.", "Lateral-entry B.Tech", "Software Developer"] },
    { label: "Certification route", chain: ["Any Bachelor's Degree", "Programming certifications", "Projects & internship", "Junior Developer"] },
  ],
};
