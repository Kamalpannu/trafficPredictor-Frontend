import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTrafficCount(count: number): string {
  return new Intl.NumberFormat().format(count)
}

export function getTrafficTrend(current: number, previous: number): "up" | "down" | "stable" {
  const threshold = 5 // 5% threshold for stability
  const percentChange = ((current - previous) / previous) * 100

  if (Math.abs(percentChange) <= threshold) return "stable"
  return percentChange > 0 ? "up" : "down"
}

export function formatTimestamp(timestamp: string, options?: Intl.DateTimeFormatOptions): string {
  return new Date(timestamp).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    ...options,
  })
}
