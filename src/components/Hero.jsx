import { Marquee3D } from "./Marquee3D";
import { ShimmerButton } from "./ui/shimmer-button";
import { TypingAnimation } from "./ui/typing-animation";
import { TextAnimate } from "./ui/text-animate";
import { Download }from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="col-span-12">
      <div className="relative flex bg-zinc-900 border border-zinc-800 z-10">
        <div className="max-w-3xl p-8 md:p-12 lg:p-16">
          <TypingAnimation className="block font-mono text-sm uppercase tracking-[0.2em] text-zinc-400">
            // FRONT-END DEVELOPER
          </TypingAnimation>
          <TextAnimate
            animation="blurIn"
            as="h1"
            className="block mt-4 text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight"
          >
            Building Engaging Experiences for the Modern Web.
          </TextAnimate>
          <TextAnimate
            animation="blurInUp"
            by="character"
            className="mt-6 text-lg text-zinc-400 max-w-2xl"
          >
            I’m a Front-End Developer with 3 years of experience specializing in
            React and Next.js. I focus on crafting clean, responsive, and
            high-performance interfaces that deliver seamless user experiences.
          </TextAnimate>
          <div className="mt-10 flex items-center gap-x-6 flex-wrap gap-y-4">
            <a href="/fardee-resume.pdf" target="_blank">
              <ShimmerButton
                background="#fff"
                shimmerColor="#000"
                className="shadow-2xl"
                borderRadius="0"
              >
                <span className="text-base font-bold text-black mr-2">
                  Download CV
                </span>
                <Download color="black" size={20} />
              </ShimmerButton>
            </a>
            <a
              className="text-base font-semibold text-white group flex items-center gap-2"
              href="#projects"
            >
              View My Projects{" "}
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>

        <Marquee3D />
      </div>
    </section>
  );
}
