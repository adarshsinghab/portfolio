import { NavLink, Project, SkillCategory } from "@/types";

export const NAV_LINKS: NavLink[] = [
  { title: "Home", href: "#home" },
  { title: "About", href: "#about" },
  { title: "Projects", href: "#projects" },
  { title: "Contact", href: "#contact" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend & UI",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 85 },
    ],
  },
  {
    title: "Creative & 3D",
    skills: [
      { name: "WebGL / OGL", level: 75 },
      { name: "Three.js / R3F", level: 80 },
      { name: "GSAP", level: 85 },
      { name: "UI / UX Design", level: 90 },
    ],
  },
  {
    title: "Backend & Tools",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "Firebase / Supabase", level: 75 },
      { name: "Git & CI/CD", level: 85 },
      { name: "Figma", level: 90 },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Lumina Studio",
    category: "Web & UI/UX",
    description: "A premium photography portfolio with high-performance WebGL transitions and fluid typography.",
    image: "/images/profile.jpg", // Using placeholder available
    year: "2025",
  },
  {
    id: "proj-2",
    title: "Aura Branding",
    category: "Graphic Design",
    description: "Complete visual identity and brand guidelines for a futuristic tech startup.",
    image: "/images/profile.jpg",
    year: "2024",
  },
  {
    id: "proj-3",
    title: "Nexus Dashboard",
    category: "Web & UI/UX",
    description: "Complex data visualization dashboard with real-time analytics and dark mode.",
    image: "/images/profile.jpg",
    year: "2024",
  },
  {
    id: "proj-4",
    title: "Motion Reel '23",
    category: "Video & Motion",
    description: "A compilation of 3D motion design and kinetic typography animations.",
    image: "/images/profile.jpg",
    year: "2023",
  },
];
