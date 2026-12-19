import { useMemo } from "react";
import type { CSSProperties } from "react";

interface MeteorsBackgroundProps {
  count?: number;
}

interface MeteorConfig {
  id: number;
  leftPercent: number;
  topPercent: number;
  delaySeconds: number;
  durationSeconds: number;
  tailLength: number;
  headColor: string;
  tailColor: string;
  opacity: number;
}

const METEOR_PALETTES = [
  { head: "#F8F5F0", tail: "rgba(248, 245, 240, 0.52)" },
  { head: "#F8F5F0", tail: "rgba(203, 213, 225, 0.45)" },
  { head: "#2DD4BF", tail: "rgba(45, 212, 191, 0.55)" },
  { head: "#FF8A00", tail: "rgba(255, 138, 0, 0.52)" },
  { head: "#E2E8F0", tail: "rgba(148, 163, 184, 0.42)" },
];

// Deterministic pseudo-random helper so meteor positions stay stable without effect re-renders.
function seeded(index: number, salt: number): number {
  const x = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function MeteorsBackground({ count = 18 }: MeteorsBackgroundProps) {
  const meteors = useMemo<MeteorConfig[]>(() => {
    return Array.from({ length: count }, (_, idx) => {
      const palette = METEOR_PALETTES[idx % METEOR_PALETTES.length];

      return {
        id: idx,
        leftPercent: 8 + seeded(idx, 1) * 102,
        topPercent: -8 + seeded(idx, 2) * 42,
        delaySeconds: seeded(idx, 3) * 9,
        durationSeconds: 3.4 + seeded(idx, 4) * 5.6,
        tailLength: 55 + Math.round(seeded(idx, 5) * 75),
        headColor: palette.head,
        tailColor: palette.tail,
        opacity: 0.45 + seeded(idx, 6) * 0.4,
      };
    });
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className="meteors-layer pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {meteors.map((meteor) => {
        const style: CSSProperties = {
          top: `${meteor.topPercent}%`,
          left: `${meteor.leftPercent}%`,
          animationDelay: `${meteor.delaySeconds.toFixed(2)}s`,
          animationDuration: `${meteor.durationSeconds.toFixed(2)}s`,
          backgroundColor: meteor.headColor,
          boxShadow: `0 0 6px 1px ${meteor.tailColor}`,
          ["--meteor-opacity" as string]: meteor.opacity.toFixed(2),
        };

        return (
          <span
            key={meteor.id}
            style={style}
            className="animate-meteor absolute h-[2px] w-[2px] rounded-full opacity-0"
          >
            <span
              style={{
                width: `${meteor.tailLength}px`,
                background: `linear-gradient(to left, ${meteor.tailColor}, transparent)`,
              }}
              className="absolute top-1/2 right-full h-[1px] -translate-y-1/2"
            />
          </span>
        );
      })}
    </div>
  );
}
