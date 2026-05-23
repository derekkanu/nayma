import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind class names safely.
 *
 * Combines `clsx` (conditional class composition) with `tailwind-merge`
 * (so conflicting utilities like `px-2 px-4` resolve to the last one).
 *
 * @example
 * cn("px-2 py-1", isActive && "bg-primary", "px-4") // -> "py-1 bg-primary px-4"
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
