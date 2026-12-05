import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes so a passed `className` reliably overrides defaults. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
