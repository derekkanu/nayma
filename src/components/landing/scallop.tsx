import { cn } from "@/lib/utils";

/**
 * A scalloped seashell fan built from overlapping petals. Used as a faint,
 * oversized background flourish in the journal and footer. Color is inherited
 * via `currentColor`; control intensity with opacity on the wrapper.
 */
export function Scallop({ className }: { className?: string }) {
  const PIVOT_X = 300;
  const PIVOT_Y = 600;
  const COUNT = 15;
  const SPREAD = 64; // degrees to each side of vertical

  return (
    <svg viewBox="0 0 600 600" className={cn("overflow-visible", className)} aria-hidden>
      {Array.from({ length: COUNT }).map((_, i) => {
        const t = i / (COUNT - 1);
        const angle = -SPREAD + t * (SPREAD * 2);
        return (
          <ellipse
            key={i}
            cx={PIVOT_X}
            cy={300}
            rx={24}
            ry={300}
            transform={`rotate(${angle} ${PIVOT_X} ${PIVOT_Y})`}
            fill="currentColor"
            fillOpacity="0.5"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
        );
      })}
    </svg>
  );
}
