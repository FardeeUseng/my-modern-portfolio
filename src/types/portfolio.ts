export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillItem {
  name: string;
  bgColor: string;
  textColor: string;
  glowColor: string;
  iconKey:
    | "javascript"
    | "typescript"
    | "html5"
    | "css3"
    | "react"
    | "nextjs"
    | "electron"
    | "redux"
    | "zustand"
    | "jotai"
    | "tanstack"
    | "tailwind"
    | "mui"
    | "antd"
    | "bootstrap"
    | "rhf"
    | "zod"
    | "yup"
    | "git"
    | "docker"
    | "figma"
    | "postman"
    | "jira"
    | "trello";
}

export interface SkillCategory {
  id: string;
  label: string;
  items: SkillItem[];
}

export type ProjectPreviewKey =
  | "aero9"
  | "d-campus"
  | "dkidhai"
  | "population-growth-dashboard";

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  description: string;
  longDescription: string;
  highlights: string[];
  role: string;
  period: string;
  company: string;
  tags: string[];
  previewKey: ProjectPreviewKey;
  thumbnailSrc: string;
  thumbnailAlt: string;
  badge: string;
  liveUrl: string;
  githubUrl?: string;
  cardAction: "live" | "modal";
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  badge?: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  title: string;
  institution: string;
  details: string;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  href: string;
  iconKey: "github" | "linkedin" | "medium";
}

export interface ArticleItem {
  id: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readingTime: string;
  tags: string[];
  url: string;
}
