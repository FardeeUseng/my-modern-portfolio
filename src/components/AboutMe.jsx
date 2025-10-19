import { AnimatedSpan, Terminal, TypingAnimation } from "./ui/terminal";
import { TextAnimate } from "./ui/text-animate";

export default function AboutMe() {
  return (
    <>
      <section id="about" className="col-span-12 lg:col-span-7">
        <div className="bg-zinc-900 border border-zinc-800 p-8 md:p-12 h-full">
          <TypingAnimation className="font-mono text-sm uppercase tracking-[0.2em] text-zinc-400">
            // ABOUT ME
          </TypingAnimation>
          <TextAnimate
            animation="fadeIn"
            by="line"
            as="h2"
            className="block mt-4 text-3xl font-bold text-white"
          >
            Where Creativity Meets Clean Code
          </TextAnimate>
          <TextAnimate
            animation="fadeIn"
            by="line"
            as="p"
            className="block mt-6 text-base text-zinc-400"
          >
            I'm a Frontend Developer with over 3 years of experience 
            building web applications using React, Next.js, and TypeScript.
          </TextAnimate>
          <TextAnimate
            animation="fadeIn"
            by="line"
            as="p"
            className="block mt-4 text-base text-zinc-400"
          >
            I'm passionate about crafting beautiful, user-friendly, and fully 
            responsive interfaces that work seamlessly across all devices.
          </TextAnimate>
          <TextAnimate
            animation="fadeIn"
            by="line"
            as="p"
            className="block mt-4 text-base text-zinc-400"
          >
            Throughout my career, I've worked on a wide range of projects 
            from corporate websites and internal dashboards to fast-loading 
            landing pages focused on delivering an exceptional user experience.
          </TextAnimate>
          <TextAnimate
            animation="fadeIn"
            by="line"
            as="p"
            className="block mt-4 text-base text-zinc-400"
          >
            I'm also skilled at collaborating with UX/UI designers, backend 
            developers, and QA teams, with a strong focus on clear communication 
            and aligning with team goals. I enjoy working in cross-functional 
            teams where we can turn ideas into products that truly solve user needs.
          </TextAnimate>
        </div>
      </section>

      <div className="col-span-12 lg:col-span-5">
        <div className="bg-zinc-900 border border-zinc-800 h-full px-3 py-8 md:py-12">
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-zinc-400">
            // Command Prompt
          </p>
          <Terminal className="bg-zinc-900 mt-4">
            <TypingAnimation>&gt; hello, This is my Portfolio</TypingAnimation>
            <AnimatedSpan className="text-green-500">
              ✔ Frontend Developer
            </AnimatedSpan>
            <AnimatedSpan className="text-green-500">
              ✔ 3 years experience with React & Next.js
            </AnimatedSpan>
            <AnimatedSpan className="text-green-500">
              ✔ Passionate about UI, UX, and responsive design
            </AnimatedSpan>
            <AnimatedSpan className="text-green-500">
              ✔ Skilled in TypeScript, Tailwind CSS
            </AnimatedSpan>
            <AnimatedSpan className="text-green-500">
              ✔ Lover of clean code and smooth user experiences
            </AnimatedSpan>
            <TypingAnimation className="text-blue-500 mt-2">
              ℹ Let's build something amazing together.
            </TypingAnimation>
          </Terminal>
        </div>
      </div>
    </>
  );
}
