import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function fmtFileName(name: string, forgiveQuotes = false) {
  // Remove forbidden characters
  const forbiddenChars = forgiveQuotes
    ? /[\x00-\x1F\x7F<>:/\\|?*]/g
    : /[\x00-\x1F\x7F<>:"/\\|?*']/g
  return name.replaceAll(" ", "_").replaceAll(forbiddenChars, "")
}

export function fmtTxtForSearch(str: string) {
  return str
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
}

export function chunkArray<T>(arr: T[], chunkSize: number): T[][] {
  const result = []
  for (let i = 0; i < arr.length; i += chunkSize) {
    result.push(arr.slice(i, i + chunkSize))
  }
  return result
}

export function arrayToOptions<T extends string | number>(
  arr: T[]
): Array<{ label: string; value: T }> {
  return arr.map((v) => ({ label: v as string, value: v }))
}
