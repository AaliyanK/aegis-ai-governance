import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { formatDistanceToNow } from "date-fns"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Honest relative-time label from a published date. Never fabricates crawl/index freshness. */
export function relativeDate(iso: string | null): string {
  if (!iso) return "Publish date unknown"
  try {
    return `Published ${formatDistanceToNow(new Date(iso), { addSuffix: true })}`
  } catch {
    return "Publish date unknown"
  }
}

export function isWithinDays(iso: string | null, days: number): boolean {
  if (!iso) return false
  const d = new Date(iso).getTime()
  if (Number.isNaN(d)) return false
  return Date.now() - d <= days * 24 * 60 * 60 * 1000
}
