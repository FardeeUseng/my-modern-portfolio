import {
  SiZod,
  SiGit,
  SiMui,
  SiJira,
  SiHtml5,
  SiFigma,
  SiReact,
  SiRedux,
  SiTrello,
  SiDocker,
  SiPostman,
  SiElectron,
  SiNextdotjs,
  SiAntdesign,
  SiBootstrap,
  SiJavascript,
  SiReactquery,
  SiTypescript,
  SiTailwindcss,
  SiReacthookform,
} from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa6";

import type { SkillItem } from "@/types/portfolio";
import type { CSSProperties, ComponentType } from "react";

interface IconProps {
  className?: string;
  style?: CSSProperties;
}

function ZustandIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="6.5" cy="7.5" r="2.6" fill="currentColor" />
      <circle cx="17.5" cy="7.5" r="2.6" fill="currentColor" />
      <ellipse cx="12" cy="13.5" rx="7.2" ry="6.2" fill="currentColor" />
      <circle cx="9.6" cy="12.2" r="1.05" fill="#1b1b1b" />
      <circle cx="14.4" cy="12.2" r="1.05" fill="#1b1b1b" />
      <ellipse cx="12" cy="15.1" rx="2.4" ry="1.8" fill="#f8f5f0" />
      <circle cx="12" cy="14.4" r="0.85" fill="#1b1b1b" />
    </svg>
  );
}

function JotaiIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 3.2C7.8 3.2 5 6.4 5 10.6v7.1c0 .9 1 1.4 1.7.9l2-1.4c.5-.3 1.1-.3 1.6 0l1.1.8c.4.3.9.3 1.2 0l1.1-.8c.5-.3 1.1-.3 1.6 0l2 1.4c.7.5 1.7 0 1.7-.9v-7.1c0-4.2-2.8-7.4-7-7.4Z"
        fill="currentColor"
      />
      <circle cx="9.7" cy="10.6" r="1.2" fill="#1b1b1b" />
      <circle cx="14.3" cy="10.6" r="1.2" fill="#1b1b1b" />
    </svg>
  );
}

function YupIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.5L4.5 5.6v5.9c0 4.8 3.2 8.7 7.5 10 4.3-1.3 7.5-5.2 7.5-10V5.6L12 2.5Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 12.2l2.4 2.4 4.8-5.1"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ICON_MAP: Record<SkillItem["iconKey"], ComponentType<IconProps>> = {
  javascript: SiJavascript,
  typescript: SiTypescript,
  html5: SiHtml5,
  css3: FaCss3Alt,
  react: SiReact,
  nextjs: SiNextdotjs,
  electron: SiElectron,
  redux: SiRedux,
  zustand: ZustandIcon,
  jotai: JotaiIcon,
  tanstack: SiReactquery,
  tailwind: SiTailwindcss,
  mui: SiMui,
  antd: SiAntdesign,
  bootstrap: SiBootstrap,
  rhf: SiReacthookform,
  zod: SiZod,
  yup: YupIcon,
  git: SiGit,
  docker: SiDocker,
  figma: SiFigma,
  postman: SiPostman,
  jira: SiJira,
  trello: SiTrello,
};

export function SkillIcon({
  iconKey,
  className = "h-3.5 w-3.5 shrink-0",
}: {
  iconKey: SkillItem["iconKey"];
  className?: string;
}) {
  const Icon = ICON_MAP[iconKey];

  return <Icon className={className} />;
}
