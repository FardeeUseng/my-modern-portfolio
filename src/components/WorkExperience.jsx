import {
  Accordion,
  AccordionItem,
  AccordionContent,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TypingAnimation } from "./ui/typing-animation";
import { TextAnimate } from "./ui/text-animate";
import { ArrowDownAZ } from "lucide-react";

export default function WorkExperience() {
  const experiences = [
    {
      key: "frontend-ics",
      title: "Front-end Developer at ICreativeSystems Co.,Ltd",
      sub_title: "Jun 2022 - Aug 2023:",
      content: (
        <ul class="list-disc ml-16 text-base">
          <li>
            Developed user interfaces with React, TypeScript, and Material UI
          </li>
          <li>
            Collaborate with designer and Backend teams to ensure seamless
            integration of UX/UI designs and APIs.
          </li>
          <li>Develop a responsive and user friendly.</li>
        </ul>
      ),
    },
    {
      key: "fullstack-ics",
      title: "Full-Stack Developer ICreativeSystems Co.,Ltd",
      sub_title: "Set 2023 - Dec 2023:",
      content: (
        <ul class="list-disc ml-16 text-base">
          <li>Separated responsibilities between Front-end and Back-end</li>
          <li>Developed front-end using React, TypeScript, and Material UI</li>
          <li>Developed APIs using Golang for back-end.</li>
          <li>Managed PostgreSQL database.</li>
          <li>Utilized Docker and Google Cloud Platform.</li>
        </ul>
      ),
    },
    {
      key: "ptt-digital",
      title: "Front-End Developer at PTT Digital Solution (Outsourced Onsite)",
      sub_title: "May 2024 - APR 2025:",
      content: (
        <ul class="list-disc ml-16 text-base">
          <li>
            Developed and maintained a POS BackOffice Web Application for a
            large-scale retail business.
          </li>
          <li>
            Built the front-end using Next.js and TypeScript, ensuring
            scalability and performance.
          </li>
          <li>
            Worked closely with back-end developers and business teams (without
            a dedicated UX/UI team) to design and implement UI components based
            on business requirements.
          </li>
          <li>
            Integrated various APIs to support POS operations, data analytics,
            and real-time updates.
          </li>
        </ul>
      ),
    },
  ];

  return (
    <section id="work-expereince" className="col-span-12">
      <div className="flex flex-col gap-6 bg-zinc-900 border border-zinc-800 p-8 md:p-12">
        <div>
          <TypingAnimation className="block font-mono text-sm uppercase tracking-[0.2em] text-zinc-400">
            // Work Experience
          </TypingAnimation>
          <TextAnimate
            animation="blurIn"
            as="h1"
            className="block mt-4 text-3xl font-bold text-white"
          >
            Work Experience
          </TextAnimate>
        </div>
        <Accordion
          type="multiple"
          collapsible
          className="w-full"
          defaultValue="ptt-digital"
        >
          {experiences.map(({ key, title, sub_title, content }) => (
            <AccordionItem key={key} value={key}>
              <AccordionTrigger>
                <div className="flex items-center gap-4">
                  <ArrowDownAZ size={40} />
                  <div className="flex flex-col">
                    <h3 className="text-xl">{title}</h3>
                    <p class="text-sm mt-1">{sub_title}</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent>{content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
