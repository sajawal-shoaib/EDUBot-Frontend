import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge conditional class names and resolve Tailwind conflicts.
 * Usage: cn("px-4 py-2", isActive && "bg-indigo-600", className)
 *
 * Requires: npm install clsx tailwind-merge
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
