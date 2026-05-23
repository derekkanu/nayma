import type { LucideIcon } from "lucide-react";

/** A single navigation entry. */
export interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
}

/** A navigation entry that renders an icon. */
export interface NavItemWithIcon extends NavItem {
  icon: LucideIcon;
}

/** Convenience type for components that accept arbitrary children. */
export type WithChildren<T = unknown> = T & { children: React.ReactNode };
