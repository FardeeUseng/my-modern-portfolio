import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { ArrowDownAZ } from "lucide-react";

export default function Educations() {
  const educations = [
    {
      key: "english-preparation",
      title: "English Language Preparation",
      sub_title: "2017-2018: Fatoni University.",
    },
    {
      key: "it-major",
      title: "Bachelor's Degree in IT(Information Technology)",
      sub_title: "2018-2022: Fatoni University.",
      content: (
        <div class="mt-3 text-gray-200 text-sm sm:text-md">
          <h3>
            <b>Final Project :</b> Room Reservation System
          </h3>
          <p class="font-light indent-5">
            An online system for booking university meeting rooms, developed to
            streamline and digitize the reservation process. The application was
            built using PHP, MySQL, Bootstrap, jQuery, and AJAX to enable
            real-time interaction and a responsive user interface.
          </p>
        </div>
      ),
    },
  ];
  return (
    <section id="certifications" className="col-span-12 lg:col-span-8">
      <div className="bg-zinc-900 border border-zinc-800 p-8 md:p-12 h-full">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-zinc-400">
          // Educations
        </p>
        <h2 className="mt-4 text-3xl font-bold text-white">Educations</h2>
        <Accordion
          type="single"
          collapsible
          className="w-full"
          defaultValue="it-major"
        >
          {educations.map(({ key, title, sub_title, content }) => (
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
