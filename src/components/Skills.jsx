import {
  Accordion,
  AccordionItem,
  AccordionContent,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TextAnimate } from "./ui/text-animate";
import { Blocks, ToolCase, Truck } from "lucide-react";
import { TypingAnimation } from "./ui/typing-animation";

export default function Skills() {
  const skills = [
    {
      key: "frontend-development",
      title: "Frontend Development",
      icon: <Blocks size={20} />,
      content: (
        <ul class="list-disc ml-16 text-base">
          <li>
            <b>Languages:</b> JavaScript (ES6+), TypeScript, HTML
          </li>
          <li>
            <b>Frameworks & Libraries:</b> React.js, Next.js
          </li>
          <li>
            <b>State Management:</b> Redux, Redux Toolkit, React Query
          </li>
          <li>
            <b>UI & Styling:</b> Material-UI (MUI), Ant Design, Tailwind CSS,
            Bootstrap, SCSS, CSS, styled-components
          </li>
          <li>
            <b>Charts & Data Visualization:</b> Chart.js
          </li>
          <li>
            <b>Animations:</b> Framer Motion
          </li>
        </ul>
      ),
    },
    {
      key: "api-development",
      title: "API Development",
      icon: <Truck size={20} />,
      content: (
        <ul class="list-disc ml-16 text-base">
          <li>
            <b>Data Fetching & API Handling:</b> Axios
          </li>
          <li>
            <b>Authentication & Security:</b> NextAuth.js
          </li>
          <li>
            <b>Containerization:</b> Docker
          </li>
        </ul>
      ),
    },
    {
      key: "tools-and-workflow",
      title: "Tools & Workflow:",
      icon: <ToolCase size={20} />,
      content: (
        <ul class="list-disc ml-16 text-base">
          <li>
            <b>Design & Prototyping:</b> Figma
          </li>
          <li>
            <b>API Testing & Development:</b> Postman
          </li>
          <li>
            <b>Version Control:</b> Git, GitHub and Gitlab
          </li>
        </ul>
      ),
    },
  ];

  return (
    <section id="skills" className="col-span-12">
      <div className="flex flex-col gap-6 bg-zinc-900 border border-zinc-800 p-8 md:p-12">
        <div>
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
        </div>
        <Accordion
          type="multiple"
          collapsible
          className="w-full"
          defaultValue="frontend-development"
        >
          {skills.map(({ key, icon, content, title }) => (
            <AccordionItem key={key} value={key}>
              <AccordionTrigger>
                <div className="flex items-center gap-4">
                  {icon}
                  <h3 className="text-xl">{title}</h3>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                {content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
