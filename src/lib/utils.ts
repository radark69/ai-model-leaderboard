import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Model names arrive as "Provider: Model". The provider is usually shown
// separately (icon or subtitle), so strip the redundant prefix for clean labels.
export function shortName(name: string): string {
  const i = name.indexOf(": ")
  return i > -1 ? name.slice(i + 2) : name
}
