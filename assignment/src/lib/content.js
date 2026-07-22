import {
  Lightbulb,
  Brain,
  Users,
  ChartNoAxesColumnIncreasing,
  Settings,
  Globe,
  Banknote,
  ChartNoAxesCombined,
  Presentation,
  MonitorPlay,
  MonitorCheck,
  MonitorX,
  GraduationCap,
  Briefcase,
  BookOpenCheck,
  Puzzle,
} from "lucide-react";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Clients", href: "#clients" },
  { label: "Accredian Edge", href: "#accredianEdge" },
  { label: "CAT", href: "#cat" },
  { label: "How It Works", href: "#howItWorks" },
  { label: "FAQs", href: "#faqs" },
  { label: "Testimonials", href: "#testimonials" },
];

export const stats = [
  { value: "10K+", label: "Professionals trained for exceptional career success" },
  { value: "200+", label: "Sessions delivered with unmatched learning excellence" },
  { value: "5K+", label: "Active learners engaged in dynamic courses" },
];

export const programs = [
  { icon: Lightbulb, title: "Product & Innovation Hub" },
  { icon: Brain, title: "Gen-AI Mastery" },
  { icon: Users, title: "Leadership Elevation" },
  { icon: ChartNoAxesColumnIncreasing, title: "Tech & Data Insights" },
  { icon: Settings, title: "Operations Excellence" },
  { icon: Globe, title: "Digital Enterprise" },
  { icon: Banknote, title: "Fintech Innovation Lab" },
];

export const courseSegments = [
  {
    title: "Program Specific",
    description: "Certificate, Executive, Post Graduate Certificate",
  },
  {
    title: "Industry Specific",
    description: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
  },
  {
    title: "Topic Specific",
    description: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
  },
  {
    title: "Level Specific",
    description: "Senior Leadership, Mid-Career Professionals, Freshers",
  },
];

export const audiences = [
  {
    icon: MonitorCheck,
    title: "Tech Professionals",
    description: "Enhance expertise, embrace tech, drive innovation.",
  },
  {
    icon: MonitorX,
    title: "Non-Tech Professionals",
    description: "Adapt digitally, collaborate in tech environments.",
  },
  {
    icon: GraduationCap,
    title: "Emerging Professionals",
    description: "Develop powerful skills for rapid career growth.",
  },
  {
    icon: Briefcase,
    title: "Senior Professionals",
    description: "Strengthen leadership, enhance strategic decisions.",
  },
];

export const processSteps = [
  {
    icon: ChartNoAxesCombined,
    title: "Skill Gap Analysis",
    description: "Assess team skill gaps and developmental needs.",
  },
  {
    icon: Presentation,
    title: "Customized Training Plan",
    description: "Create a tailored roadmap addressing organizational goals.",
  },
  {
    icon: MonitorPlay,
    title: "Flexible Program Delivery",
    description:
      "Deliver adaptable programs aligned with industry and organizational needs.",
  },
];

export const faqCategories = ["About the Course", "About the Delivery", "Miscellaneous"];

export const faqs = [
  {
    category: "About the Course",
    question: "What types of corporate training programs does Accredian offer?",
    answer:
      "We offer certificate, executive, and post-graduate certificate programs spanning technology, leadership, and operations, each customized to your organization's goals.",
  },
  {
    category: "About the Course",
    question: "What domain specializations are available?",
    answer:
      "Product & Innovation, Gen-AI, Leadership, Data & Analytics, Operations, Digital Enterprise, and Fintech, with more added as industries evolve.",
  },
  {
    category: "About the Delivery",
    question: "How are the sessions delivered?",
    answer:
      "Programs are delivered live online, on-site, or in a blended format, backed by a learning platform for tracking progress and resources.",
  },
  {
    category: "About the Delivery",
    question: "Can the schedule be customized for our team?",
    answer:
      "Yes, cohort timing, pace, and depth are tailored around your team's working hours and business calendar.",
  },
  {
    category: "Miscellaneous",
    question: "Do you provide certificates on completion?",
    answer:
      "Every participant receives a verifiable certificate of completion recognized across our partner network.",
  },
  {
    category: "Miscellaneous",
    question: "How do we get started?",
    answer:
      "Share your team's goals through the enquiry form and an advisor will follow up with a tailored proposal within two business days.",
  },
];

export const testimonials = [
  {
    company: "ADP",
    logo: "/images/adp.svg",
    quote:
      "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
  },
  {
    company: "Bayer",
    logo: "/images/bayer.svg",
    quote:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
  },
  {
    company: "Reliance Industries",
    logo: "/images/rel.png",
    quote:
      "Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees.",
  },
];
