import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// tarihe göre ayarlama -24/07/2025 gibi
export function formatDate(date?: string | Date | null, locale = "tr-TR"): string {
  if (!date) return "-";
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString(locale);
}

//kelime klırpma özeliği
export function truncateText(text: string, maxWords = 10): string {
  const words = text.split(" ");
  if (words.length <= maxWords) return text;
  return words.slice(0, maxWords).join(" ") + "...";
}

// güvenli kontrol
export function safeGet<T, K extends keyof T>(obj: T | undefined | null, key: K, defaultValue: T[K]): T[K] {
  if (obj && obj[key] !== undefined && obj[key] !== null) return obj[key];
  return defaultValue;
}
