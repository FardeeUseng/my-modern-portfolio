import { cn } from "@/lib/utils";
import { Marquee } from "./ui/marquee.jsx";

const reviews = [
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
          <p className="text-lg font-bold text-white">{title}</p>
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
