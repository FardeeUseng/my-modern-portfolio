import { Meteors } from "@/components/ui/meteors";
import { cn } from "@/lib/utils";
import { GridPattern } from "@/components/ui/grid-pattern";

export default function Background() {
  return (
    <div className="fixed inset-0">
      <Meteors number={20} />
      <div className="relative flex size-full items-center justify-center overflow-hidden rounded-lg border p-20">
        <GridPattern
          width={30}
          height={30}
          x={-1}
          y={-1}
          className={cn(
            "[mask-image:linear-gradient(to_bottom_right,white,transparent,transparent)]"
          )}
        />
      </div>
    </div>
  );
}
