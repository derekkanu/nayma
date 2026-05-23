import { cn } from "@/lib/utils";

/** A small five-petal flower glyph that anchors the Nayma identity. */
export function FlowerMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <g fill="currentColor">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="12"
            cy="6.4"
            rx="2.7"
            ry="4.4"
            transform={`rotate(${deg} 12 12)`}
            opacity="0.92"
          />
        ))}
      </g>
      <circle cx="12" cy="12" r="2.4" fill="var(--cream)" />
    </svg>
  );
}

/** The "nayma" wordmark, optionally preceded by the flower glyph. */
export function Wordmark({
  className,
  markClassName,
  showMark = true,
}: {
  className?: string;
  markClassName?: string;
  showMark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-end gap-1", className)}>
      {showMark && <FlowerMark className={cn("mb-1 size-[0.7em]", markClassName)} />}
      <span className="font-display lowercase leading-none tracking-tight">
        nayma
        <sup className="ml-0.5 align-super text-[0.32em] opacity-70">®</sup>
      </span>
    </span>
  );
}
