import { cn } from "@/lib/utils";
import { Marquee } from "./ui/marquee.jsx";
import appLanding from "../assets/thumbnails/app-landing.png";
import freelancerShowcase from "../assets/thumbnails/freelancer-showcase.png";
import personalortfolio from "../assets/thumbnails/personal-portfolio.png";
import sassLading from "../assets/thumbnails/sass.png";

const reviews = [
  {
    title: "Personal Portfolio Landing Template",
    description:
      "A modern and elegant landing page designed for showcasing your personal brand, skills, and projects with style.",
    image: personalortfolio,
  },
  {
    title: "Freelancer Showcase Landing Template",
    description:
      "A sleek and professional template built for freelancers, developers, and designers to highlight their work and attract clients.",
    image: freelancerShowcase,
  },
  {
    title: "SASS Landing Template",
    description:
      "A clean and responsive landing page built for SaaS startups to present features, pricing, and benefits effectively.",
    image: sassLading,
  },
  {
    title: "App Landing Template",
    description:
      "A dynamic and user-friendly template tailored for showcasing mobile or web applications with clarity and impact.",
    image: appLanding,
  },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);
const thirdRow = reviews.slice(0, reviews.length / 2);
const fourthRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({ title, description, image }) => {
  return (
    <figure
      className={cn(
        "relative h-full w-fit cursor-pointer overflow-hidden rounded-md sm:w-36",
        "border-gray-50/[.1] bg-gray-50/[.10] hover:bg-gray-50/[.15]"
      )}
    >
      <div className="group relative">
        <div
          className="w-full aspect-[4/3] bg-cover bg-center border border-zinc-800 group-hover:border-white transition-colors"
          style={{
            backgroundImage: `url("${image}")`,
          }}
        />
        <div className="mt-4 p-2">
          {/* <p className="text-lg font-bold text-white">{title}</p> */}
          <p className="mt-1 text-sm text-zinc-400">{description}</p>
        </div>
      </div>
    </figure>
  );
};

export function Marquee3D() {
  return (
    <div className="absolute top-0 bottom-0 right-0 -z-10 hidden lg:block">
      <div className="relative flex h-full w-full flex-row items-center justify-center overflow-hidden [perspective:300px]">
        <div
          className="flex flex-row items-center gap-4"
          style={{
            transform:
              "translateX(-30px) translateY(-20px) translateZ(-60px) rotateX(20deg) rotateY(-30deg) rotateZ(20deg)",
          }}
        >
          <Marquee pauseOnHover vertical className="[--duration:20s]">
            {firstRow.map((review) => (
              <ReviewCard key={review.title} {...review} />
            ))}
          </Marquee>
          <Marquee reverse pauseOnHover className="[--duration:20s]" vertical>
            {secondRow.map((review) => (
              <ReviewCard key={review.title} {...review} />
            ))}
          </Marquee>
          <Marquee reverse pauseOnHover className="[--duration:20s]" vertical>
            {thirdRow.map((review) => (
              <ReviewCard key={review.title} {...review} />
            ))}
          </Marquee>
          <Marquee pauseOnHover className="[--duration:20s]" vertical>
            {fourthRow.map((review) => (
              <ReviewCard key={review.title} {...review} />
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
}
