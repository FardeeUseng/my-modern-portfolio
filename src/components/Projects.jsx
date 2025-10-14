import { TypingAnimation } from "./ui/typing-animation";
import { TextAnimate } from "./ui/text-animate";
import personalortfolio from "../assets/thumbnails/personal-portfolio.png";
import freelancerShowcase from "../assets/thumbnails/freelancer-showcase.png";
import sassLading from "../assets/thumbnails/sass.png";
import appLanding from "../assets/thumbnails/app-landing.png";

export default function Projects() {
  const projects = [
    {
      title: "Personal Portfolio Landing Template",
      description: "A modern and elegant landing page designed for showcasing your personal brand, skills, and projects with style.",
      image: personalortfolio,
      url: "https://fardeeuseng.github.io/creative-portfolio-templates/personal-portfolio/document",
    },
    {
      title: "Freelancer Showcase Landing Template",
      description: "A sleek and professional template built for freelancers, developers, and designers to highlight their work and attract clients.",
      image: freelancerShowcase,
      url: "https://fardeeuseng.github.io/creative-portfolio-templates/freelancer-showcase/document",
    },
    {
      title: "SASS Landing Template",
      description: "A clean and responsive landing page built for SaaS startups to present features, pricing, and benefits effectively.",
      image: sassLading,
      url: "https://fardeeuseng.github.io/tech-startup-templates/sass-landing/document",
    },
    {
      title: "App Landing Template",
      description: "A dynamic and user-friendly template tailored for showcasing mobile or web applications with clarity and impact.",
      image: appLanding,
      url: "https://fardeeuseng.github.io/tech-startup-templates/app-landing/document"
    },
  ];

  return (
    <section id="projects" className="col-span-12">
      <div className="bg-zinc-900 border border-zinc-800 p-8 md:p-12">
        <TypingAnimation className="font-mono text-sm uppercase tracking-[0.2em] text-zinc-400">
          // PROJECTS
        </TypingAnimation>
        <TextAnimate
          animation="blurIn"
          as="h1"
          className="mt-4 text-3xl font-bold text-white"
        >
          Selected Works
        </TextAnimate>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-x-8 gap-y-12">
          {projects.map((project, index) => (
            <div key={index} className="group relative">
              <a href={project.url} target="_blank">
                <img
                  src={project.image}
                  className="w-full aspect-[4/3] border border-zinc-800 group-hover:border-white transition-colors object-cover"
                  alt={project.title || "Project Image"}
                />
              </a>
              <div className="mt-4">
                <p className="text-lg font-bold text-white">{project.title}</p>
                <p className="mt-1 text-sm text-zinc-400">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
