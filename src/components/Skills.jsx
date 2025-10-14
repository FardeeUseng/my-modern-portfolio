import { WarpBackground } from "@/components/ui/warp-background";
import { IconCloud } from "@/components/ui/icon-cloud";
import { TypingAnimation } from "./ui/typing-animation";
import { TextAnimate } from "./ui/text-animate";
import { Languages, Library, NotebookPen, LayoutDashboard } from "lucide-react";

export default function Skills() {
  const skills = [
    {
      percentage: 80,
      title: "Languages",
      tools: "JavaScript, TypeScript, HTML",
      icon: <Languages size={50} />,
    },
    {
      percentage: 75,
      title: "Frameworks & Libraries",
      tools: "ReactJs, NextJs",
      icon: <Library size={50} />,
    },
    {
      percentage: 80,
      title: "State Managemnet",
      tools: "Redux, Redux Toolkit, Zustand, React Query",
      icon: <NotebookPen size={50} />,
    },
    {
      percentage: 90,
      title: "UI & Styling",
      tools:
        "MUI, Ant Design, Tailwind CSS, Bootstrap, SCSS, CSS, Styled-components",
      icon: <LayoutDashboard size={50} />,
    },
  ];

  const slugs = [
    "html5",
    "css",
    "sass",
    "typescript",
    "javascript",
    "react",
    "nextdotjs",
    "mui",
    "antdesign",
    "tailwindcss",
    "bootstrap",
    "styledcomponents",
    "chartdotjs",
    "reactquery",
    "redux",
    "docker",
    "git",
    "jira",
    "github",
    "gitlab",
    "figma",
    "postman",
  ];

  const images = slugs.map(
    (slug) => `https://cdn.simpleicons.org/${slug}/${slug}`
  );

  return (
    <section id="skills" className="col-span-12">
      <div className="flex flex-col md:flex-row gap-6 bg-zinc-900 border border-zinc-800 p-8 md:p-12">
        <div className="md:w-2/3">
          <TypingAnimation className="block font-mono text-sm uppercase tracking-[0.2em] text-zinc-400">
            // FRONT-END SKILLS
          </TypingAnimation>
          <TextAnimate
            animation="blurIn"
            as="h1"
            className="block mt-4 text-3xl font-bold text-white"
          >
            Technical Proficiencies
          </TextAnimate>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">{skill.icon}</div>
                <p className="mt-2 text-sm font-semibold tracking-wider uppercase">
                  {skill.title}
                </p>
                <p className="mt-1 text-xs text-zinc-400">{skill.tools}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative h-full md:w-1/3 flex justify-center items-center">
          <IconCloud images={images} />
        </div>
      </div>
    </section>
  );
}
