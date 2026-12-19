import { cn } from "@/lib/utils";

interface ProjectThumbnailProps {
  thumbnailSrc: string;
  thumbnailAlt: string;
  className?: string;
}

export function ProjectThumbnail({
  thumbnailSrc,
  thumbnailAlt,
  className = "",
}: ProjectThumbnailProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-white/10 bg-[#0b0f16]",
        className,
      )}
    >
      <img
        src={thumbnailSrc}
        alt={thumbnailAlt}
        className={cn(
          "h-full w-full object-cover object-top",
          "transition-transform duration-500 group-hover:scale-[1.03]",
        )}
      />
    </div>
  );
}
