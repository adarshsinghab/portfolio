export type ProjectCategory = "All" | "Web & UI/UX" | "Graphic Design" | "Video & Motion";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  image: string;
  link?: string;
  year: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  icon?: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface NavLink {
  title: string;
  href: string;
}
