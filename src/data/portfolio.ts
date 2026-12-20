import type {
  ArticleItem,
  EducationItem,
  ExperienceItem,
  NavLinkItem,
  ProjectItem,
  SkillCategory,
  SocialLinkItem,
} from "@/types/portfolio";

export const RESUME_PATH = "/Resume-Fardee-Useng.pdf";
export const RESUME_DOWNLOAD_NAME = "Resume-Fardee-Useng.pdf";
export const HERO_AVATAR_PATH = "/images/hero-avatar.png";
export const MEDIUM_PROFILE_URL = "https://medium.com/@fardee.useng";
export const MEDIUM_RSS_URL = "https://medium.com/feed/@fardee.useng";

export const NAV_LINKS: NavLinkItem[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "articles", label: "Articles", href: "#articles" },
  { id: "education", label: "Education", href: "#education" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    items: [
      {
        name: "JavaScript (ES6+)",
        bgColor: "#F7DF1E",
        textColor: "#14161A",
        glowColor: "rgba(247, 223, 30, 0.45)",
        iconKey: "javascript",
      },
      {
        name: "TypeScript",
        bgColor: "#3178C6",
        textColor: "#FFFFFF",
        glowColor: "rgba(49, 120, 198, 0.5)",
        iconKey: "typescript",
      },
      {
        name: "HTML5",
        bgColor: "#E34F26",
        textColor: "#FFFFFF",
        glowColor: "rgba(227, 79, 38, 0.5)",
        iconKey: "html5",
      },
      {
        name: "CSS3 / SCSS",
        bgColor: "#264DE4",
        textColor: "#FFFFFF",
        glowColor: "rgba(38, 77, 228, 0.5)",
        iconKey: "css3",
      },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks",
    items: [
      {
        name: "React.js",
        bgColor: "#1A9FC2",
        textColor: "#FFFFFF",
        glowColor: "rgba(97, 218, 251, 0.45)",
        iconKey: "react",
      },
      {
        name: "Next.js",
        bgColor: "#F8F5F0",
        textColor: "#111318",
        glowColor: "rgba(248, 245, 240, 0.35)",
        iconKey: "nextjs",
      },
      {
        name: "Electron.js",
        bgColor: "#2B6F82",
        textColor: "#FFFFFF",
        glowColor: "rgba(71, 132, 143, 0.55)",
        iconKey: "electron",
      },
    ],
  },
  {
    id: "state-data",
    label: "State & Data",
    items: [
      {
        name: "Redux Toolkit",
        bgColor: "#764ABC",
        textColor: "#FFFFFF",
        glowColor: "rgba(118, 74, 188, 0.5)",
        iconKey: "redux",
      },
      {
        name: "Zustand",
        bgColor: "#C27D2C",
        textColor: "#FFFFFF",
        glowColor: "rgba(194, 125, 44, 0.5)",
        iconKey: "zustand",
      },
      {
        name: "Jotai",
        bgColor: "#A65336",
        textColor: "#FFFFFF",
        glowColor: "rgba(166, 83, 54, 0.5)",
        iconKey: "jotai",
      },
      {
        name: "TanStack Query",
        bgColor: "#D93E43",
        textColor: "#FFFFFF",
        glowColor: "rgba(217, 62, 67, 0.5)",
        iconKey: "tanstack",
      },
    ],
  },
  {
    id: "ui-styling",
    label: "UI & Styling",
    items: [
      {
        name: "Tailwind CSS",
        bgColor: "#0EA5E9",
        textColor: "#FFFFFF",
        glowColor: "rgba(14, 165, 233, 0.5)",
        iconKey: "tailwind",
      },
      {
        name: "Material UI (MUI)",
        bgColor: "#007FFF",
        textColor: "#FFFFFF",
        glowColor: "rgba(0, 127, 255, 0.5)",
        iconKey: "mui",
      },
      {
        name: "Ant Design",
        bgColor: "#E1425A",
        textColor: "#FFFFFF",
        glowColor: "rgba(225, 66, 90, 0.5)",
        iconKey: "antd",
      },
      {
        name: "Bootstrap",
        bgColor: "#7952B3",
        textColor: "#FFFFFF",
        glowColor: "rgba(121, 82, 179, 0.5)",
        iconKey: "bootstrap",
      },
    ],
  },
  {
    id: "form-validation",
    label: "Form & Validation",
    items: [
      {
        name: "React Hook Form",
        bgColor: "#EC5990",
        textColor: "#FFFFFF",
        glowColor: "rgba(236, 89, 144, 0.5)",
        iconKey: "rhf",
      },
      {
        name: "Zod",
        bgColor: "#274B8E",
        textColor: "#FFFFFF",
        glowColor: "rgba(62, 103, 177, 0.55)",
        iconKey: "zod",
      },
      {
        name: "Yup",
        bgColor: "#2D8078",
        textColor: "#FFFFFF",
        glowColor: "rgba(45, 128, 120, 0.5)",
        iconKey: "yup",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      {
        name: "Git / GitHub",
        bgColor: "#F05032",
        textColor: "#FFFFFF",
        glowColor: "rgba(240, 80, 50, 0.5)",
        iconKey: "git",
      },
      {
        name: "Docker",
        bgColor: "#2496ED",
        textColor: "#FFFFFF",
        glowColor: "rgba(36, 150, 237, 0.5)",
        iconKey: "docker",
      },
      {
        name: "Figma",
        bgColor: "#8A3FFC",
        textColor: "#FFFFFF",
        glowColor: "rgba(138, 63, 252, 0.5)",
        iconKey: "figma",
      },
      {
        name: "Postman",
        bgColor: "#FF6C37",
        textColor: "#FFFFFF",
        glowColor: "rgba(255, 108, 55, 0.5)",
        iconKey: "postman",
      },
      {
        name: "Jira",
        bgColor: "#0052CC",
        textColor: "#FFFFFF",
        glowColor: "rgba(0, 82, 204, 0.5)",
        iconKey: "jira",
      },
      {
        name: "Trello",
        bgColor: "#026AA7",
        textColor: "#FFFFFF",
        glowColor: "rgba(2, 106, 167, 0.5)",
        iconKey: "trello",
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "aero9",
    number: "01",
    title: "AERO-9 — Interactive 3D Showcase",
    description:
      "Interactive 3D product showcase for AERO-9 wireless headphones featuring a Dark Matte Graphite aesthetic, smooth scroll-driven animations, exploded view, acoustic visual effects, and bilingual (EN/TH) support.",
    longDescription:
      "A cinematic 3D product experience for AERO-9 wireless headphones built with Next.js, TypeScript, React Three Fiber, GSAP, Lenis smooth scrolling, and Zustand. Features a Dark Matte Graphite visual direction, scroll-choreographed camera transitions, interactive exploded-view disassembly, acoustic wave effects, and instant EN/TH language switching.",
    highlights: [
      "Crafted a Dark Matte Graphite 3D showcase using React Three Fiber with interactive exploded-view and acoustic visual effects.",
      "Choreographed smooth scroll-driven animations combining GSAP timelines, Lenis smooth scroll, and Zustand state.",
      "Implemented responsive layouts and full bilingual (EN/TH) support across product chapters.",
    ],
    role: "Creator & Front-End Developer",
    period: "Live Project",
    company: "Personal Project",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React Three Fiber",
      "GSAP",
      "Lenis",
      "Zustand",
    ],
    previewKey: "aero9",
    thumbnailSrc: "/images/projects/aero9.jpg",
    thumbnailAlt:
      "AERO-9 wireless headphones interactive 3D showcase in Dark Matte Graphite aesthetic",
    badge: "Live Demo",
    liveUrl: "https://d-aero9-3d-showcase.vercel.app/",
    cardAction: "live",
  },
  {
    id: "d-campus",
    number: "02",
    title: "Fatoni University 3D Campus Map (D-Campus)",
    description:
      "Interactive 3D campus map of Fatoni University featuring 43 buildings, real-time building/room search, starting-point navigation, and dynamic time-of-day atmosphere controls built with OpenStreetMap, Google Open Buildings, and AWS Terrain data.",
    longDescription:
      "An interactive 3D web map of Fatoni University built with WebGL/Three.js and TypeScript, deployed on Cloudflare Workers. Combines real-world geospatial data from OpenStreetMap, Google Open Buildings footprints, and AWS Terrain elevation tiles to render 43 campus buildings with searchable rooms, starting-point guidance, and dynamic time-of-day lighting.",
    highlights: [
      "Rendered 43 Fatoni University buildings and campus terrain using OpenStreetMap, Google Open Buildings, and AWS Terrain elevation data.",
      "Implemented real-time building/room search and starting-point navigation from the main gate.",
      "Built dynamic time-of-day atmosphere and lighting controls running smoothly in the browser via Cloudflare Workers.",
    ],
    role: "Creator & Front-End Developer",
    period: "Live Project",
    company: "Fatoni University · Personal Project",
    tags: ["Three.js / WebGL", "TypeScript", "OpenStreetMap", "Cloudflare Workers"],
    previewKey: "d-campus",
    thumbnailSrc: "/images/projects/d-campus.jpg",
    thumbnailAlt:
      "Fatoni University 3D Campus Map (D-Campus) interactive 3D view showing 43 buildings, search sidebar, and time-of-day controls",
    badge: "Live Demo",
    liveUrl: "https://d-campus.fardee-tat.workers.dev/",
    cardAction: "live",
  },
  {
    id: "dkidhai",
    number: "03",
    title: "D-KidHai (ดีคิดให้) — Online Tools Hub",
    description:
      "An all-in-one online utility and calculator web platform designed to simplify everyday tasks with fast, clean, and user-friendly tools.",
    longDescription:
      "A Thai-language online utility and calculator hub built with Next.js, React, TypeScript, and Tailwind CSS, deployed on Cloudflare Pages as an installable PWA. Brings together 89 free, no-signup tools across 13 categories including education, classroom helpers, finance & tax, health, files & images, and daily decision randomizers.",
    highlights: [
      "Offers 89 free everyday calculators and utilities organized across 13 searchable categories with zero sign-up required.",
      "Includes popular Thai tools such as GPA/GPAX, personal income tax, PromptPay QR generation, bill splitting, and electricity/installment calculators.",
      "Built with Next.js, TypeScript, and Tailwind CSS with PWA support and responsive mobile-first design on Cloudflare Pages.",
    ],
    role: "Creator & Front-End Developer",
    period: "Live Project",
    company: "Personal Project",
    tags: ["Next.js / React", "TypeScript", "Tailwind CSS", "Cloudflare Pages"],
    previewKey: "dkidhai",
    thumbnailSrc: "/images/projects/dkidhai.jpg",
    thumbnailAlt:
      "D-KidHai (ดีคิดให้) Online Tools Hub interface showing 89 utility tools, category sidebar, and instant search",
    badge: "Live Demo",
    liveUrl: "https://dkidhai.pages.dev/",
    cardAction: "modal",
  },
];

// Additional projects revealed via the "View More Projects" toggle in ProjectsSection.
export const MORE_PROJECTS: ProjectItem[] = [
  {
    id: "population-growth-dashboard",
    number: "04",
    title: "Population Labs — Global Population Growth Dashboard",
    description:
      "Interactive world population visualization dashboard powered by live World Bank data (1960–2024), featuring a 215-nation choropleth world map, animated bar chart race, comparison matrix, region filters, and bilingual (EN/TH) support.",
    longDescription:
      "A data visualization web application built with Next.js 15, React 19, TypeScript, D3-Geo, TopoJSON, Recharts, Ant Design, Tailwind CSS, and Zod. Visualizes live World Bank demographic data across 215 nations from 1960 to 2024 with a playable timeline scrubber, interactive choropleth map, animated bar chart race, multi-country comparison matrix, regional filtering, and EN/TH language switching.",
    highlights: [
      "Rendered an interactive log-scaled choropleth world map across 215 nations using D3-Geo, TopoJSON, and world-atlas.",
      "Built an animated 1960–2024 timeline player (2x speed) with Bar Chart Race, World Map, and Comparison Matrix views via Recharts.",
      "Added live World Bank data validation with Zod, country search, region/metric filters, and bilingual (EN/TH) UI using Next.js 15 & Ant Design.",
    ],
    role: "Creator & Front-End Developer",
    period: "Live Project",
    company: "Personal Project",
    tags: [
      "Next.js 15",
      "TypeScript",
      "D3-Geo",
      "Recharts",
      "Ant Design",
      "Tailwind CSS",
      "Zod",
    ],
    previewKey: "population-growth-dashboard",
    thumbnailSrc: "/images/projects/population-growth-dashboard.jpg",
    thumbnailAlt:
      "Population Labs global population growth dashboard showing interactive choropleth world map, timeline player, KPIs, and top 10 countries bar chart race",
    badge: "Live Demo",
    liveUrl: "https://population-growth-dashboard.vercel.app",
    githubUrl: "https://github.com/FardeeUseng/population-growth-dashboard",
    cardAction: "live",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "bitnance",
    period: "Nov 2025 – Present",
    role: "Front-End Developer",
    company: "Bitnance Co., Ltd",
    badge: "Current",
    summary:
      "Develop and maintain the acet.com web platform using React & Next.js, building scalable features and optimizing performance.",
    highlights: [
      "Develop and maintain acet.com using React and Next.js.",
      "Build scalable frontend features and optimize performance for better user engagement.",
      "Collaborate with product, design, and backend teams to ship features in an agile environment.",
    ],
  },
  {
    id: "ptt-digital",
    period: "May 2024 – Apr 2025",
    role: "Front-End Developer",
    company: "PTT Digital Solution",
    badge: "Outsourced Onsite",
    summary:
      "Developed a Backoffice POS system with Next.js & TypeScript while handling UI/UX design independently without a design team.",
    highlights: [
      "Built a Backoffice POS system using Next.js and TypeScript.",
      "Handled both UI/UX design and frontend development independently without a design team.",
      "Partnered with backend engineers to integrate APIs and ensure smooth system integration.",
    ],
  },
  {
    id: "ics-fullstack",
    period: "Aug 2023 – Dec 2023",
    role: "Fullstack Developer",
    company: "ICreativeSystems Co., Ltd",
    summary:
      "Decoupled monolithic systems into separated Frontend/Backend architectures using React, TypeScript, MUI, Golang, PostgreSQL, and Docker/GCP.",
    highlights: [
      "Decoupled monolithic systems into separated Frontend and Backend architectures.",
      "Built the frontend using React, TypeScript, and Material UI.",
      "Developed APIs with Golang, managed PostgreSQL, and containerized apps via Docker/GCP.",
    ],
  },
  {
    id: "ics-frontend",
    period: "Jun 2022 – Jul 2023",
    role: "Front-end Developer",
    company: "ICreativeSystems Co., Ltd",
    summary:
      "Built a cross-platform Desktop POS with Electron.js and an Influencer Platform with React, plus basic Golang/PostgreSQL APIs.",
    highlights: [
      "Desktop POS: Built a cross-platform desktop application using Electron.js to improve UI responsiveness.",
      "Influencer Platform: Developed interactive dashboards and campaign management pages using React.",
      "Contributed to backend tasks using Golang and PostgreSQL for basic API implementation.",
    ],
  },
];

export const EDUCATIONS: EducationItem[] = [
  {
    id: "bachelor-it",
    period: "Aug 2015 – Aug 2019",
    title: "Bachelor's Degree in Information Technology (English Program)",
    institution: "Fatoni University",
    details: "Information Technology program delivered in English.",
  },
  {
    id: "english-prep",
    period: "Sep 2019 – Oct 2020",
    title: "English Preparatory Program",
    institution: "Fatoni University",
    details: "Intensive one-year English language preparation.",
  },
];

export const CONTACT_ITEMS = [
  { id: "email", label: "fardee.tat@gmail.com", href: "mailto:fardee.tat@gmail.com" },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/FardeeUseng",
    iconKey: "github",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/fardee-useng/",
    iconKey: "linkedin",
  },
  {
    id: "medium",
    label: "Medium",
    href: "https://medium.com/@fardee.useng",
    iconKey: "medium",
  },
];

// Fallback articles displayed immediately and if the live Medium RSS feed is unavailable.
// Replace or expand entries anytime with specific Medium post URLs and dates.
export const FALLBACK_ARTICLES: ArticleItem[] = [
  {
    id: "debounce-vs-throttle",
    title: "Debounce vs. Throttle: Frontend Performance Optimization",
    excerpt:
      "A practical breakdown of when to debounce versus throttle high-frequency events like search input, scroll, and window resize in React applications.",
    publishedAt: "Featured",
    readingTime: "4 min read",
    tags: ["JavaScript", "Performance", "React"],
    url: MEDIUM_PROFILE_URL,
  },
  {
    id: "sse-vs-websocket",
    title: "SSE vs. WebSocket for Real-Time Web Applications",
    excerpt:
      "Comparing Server-Sent Events and WebSockets across connection model, browser support, scaling trade-offs, and practical frontend use cases.",
    publishedAt: "Featured",
    readingTime: "5 min read",
    tags: ["Web", "Real-Time", "Frontend"],
    url: MEDIUM_PROFILE_URL,
  },
  {
    id: "react-hooks-state",
    title: "Mastering React Hooks & Modern State Management",
    excerpt:
      "Practical patterns for useState, useEffect, useContext, and useReducer alongside choosing lightweight state tools as your React app scales.",
    publishedAt: "Featured",
    readingTime: "6 min read",
    tags: ["React", "Hooks", "State"],
    url: MEDIUM_PROFILE_URL,
  },
];
