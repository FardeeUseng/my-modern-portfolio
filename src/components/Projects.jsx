import { TypingAnimation } from "./ui/typing-animation";
import { TextAnimate } from "./ui/text-animate";

export default function Projects() {
  const projects = [
    {
      title: "Project Zenith",
      description: "A cutting-edge web application for a tech startup.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuANYOIib63TUQIZP6eBLVN9Ma1w7kpmCcXV8ZJeIJNkjelDQ924svO3I_AO__YgHocH_dz-fBZxTPYEoMhti3xfPuzq005Q3fdgLEAYF-rwouZTevOBDX8pz5q027LRJgPjZx1KMye5G-UjFf7NwpsCvN3Y0b4VdPQQGNRvB75K9rvJLlixcw7wh0qZFBf514iUcWC56cKsUxkrJ0Lb-NnbBBK3oa8O79OQ6uBd8OQFGypDIiFYTMvedspAAFPtDk1EjZzkf41gwfc",
    },
    {
      title: "Project Horizon",
      description: "A mobile app redesign for a fitness brand.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBYvKsaJh1XEBOLP6ax-K1ub-BgoN9FKuKuSBmIv8szxnRW5TVmjcHWa9GB1QgXnxeh-TG55Yndva_Wm63qKoRoqD91LomoQPGBhX4AhoVzNLMPyIfkLcAl4JxJ-jns1iDPqhAYowWJhc1RcI0OIITwEjvfwsAnNrqRzZJUBjDSPiT_JeALT_YkR8Gh6FR2QrEzJkvpHp5zsrPPOsEXHLLiGEXeY8zuzJ4qUljNpRuGJuTpQHIbmadVuh7KLLWCJ2TL-RukE84NXp8",
    },
    {
      title: "Project Nebula",
      description: "An e-commerce platform for a fashion retailer.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB-uqr1Clf0DkrQU5CxqziHdvPb9UvP8BiKZGb8qkZEhi3_qklybX78H7F16nHr4SqLXOUlMl-YrpGWexA5GrydgtglzXk8GjdWdwBh1XoHqDUjToNw368VY12-ka0pmqm8PF2daAhjM8f01WcLMRSRAu1HGf8rtitdBmT_rD2M0aV8OlDDpAcZq4pk9x6Pf-HdLT8gMwIzWU-gM1VsqA6suL875JHIdCIESoxgrK7FNLq23O6wPfU_5KyhoMFhzUKraRH2f8ium_4",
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
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {projects.map((project, index) => (
            <div key={index} className="group relative">
              <div
                className="w-full aspect-[4/3] bg-cover bg-center border border-zinc-800 group-hover:border-white transition-colors"
                style={{ backgroundImage: `url("${project.image}")` }}
              />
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
