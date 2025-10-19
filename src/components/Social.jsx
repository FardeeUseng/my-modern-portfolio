import { TypingAnimation } from "./ui/typing-animation";
import { TextAnimate } from "./ui/text-animate";
import clsx from "clsx";

export default function Socials() {
  const socials = [
    {
      title: "Github",
      description:
        "A collection of my frontend projects and open-source code built with React, Next.js, and TypeScript.",
      image: "/images/profile/chibi_resized_compressed.png",
      url: "https://github.com/FardeeUseng",
      background: "bg-slate-700",
    },
    {
      title: "LinkIn",
      description:
        "My professional profile, highlighting work experience, skills, and achievements as a frontend developer.",
      image: "/images/profile/profile2.jpg",
      url: "https://www.linkedin.com/in/fardee-useng",
      background: "bg-sky-700",
    },
    {
      title: "Medium",
      description:
        "I write articles focused on frontend development covering topics like React Hooks, performance tips, and UI best practices.",
      image: "/images/profile/profile.jpg",
      url: "https://medium.com/@fardee.useng",
      background: "bg-slate-950",
    },
  ];

  return (
    <section id="socials" className="col-span-12">
      <div className="bg-zinc-900 border border-zinc-800 p-8 md:p-12">
        <TypingAnimation className="font-mono text-sm uppercase tracking-[0.2em] text-zinc-400">
          // SOCIALS
        </TypingAnimation>
        <TextAnimate
          animation="blurIn"
          as="h1"
          className="mt-4 text-3xl font-bold text-white"
        >
          Selected Socials
        </TextAnimate>
        <div class="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-x-8 gap-y-12">
          {socials.map((social, index) => (
            <a
              key={index}
              className="
                row-span-1 bg-neutral-950
                rounded-md sm:rounded-xl overflow-hidden 
                shadow-lg hover:shadow-xl cursor-pointer
                hover:ring hover:ring-gray-300
              "
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div
                className={clsx(
                  "h-28 relative flex justify-center items-center",
                  social.background
                )}
              >
                <p className="text-3xl text-white">{social.title}</p>
                <div
                  className="
                  absolute left-5 -bottom-8 h-16 w-16 
                  rounded-full ring
                "
                >
                  <img
                    src={social.image}
                    alt="github"
                    className="rounded-full h-16 w-16 object-cover"
                  />
                </div>
              </div>
              <div className="h-40 bg-neutral-900 py-2">
                <div>
                  <h2 className="ml-24 text-lg text-white">Fardee Useng</h2>
                  <p
                    className="
                    p-4 indent-5
                    text-sm
                  "
                  >
                    {social.description}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
