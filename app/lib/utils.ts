import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function fmtFileName(name: string) {
  // Remove forbidden characters
  return name.replaceAll(" ", "_").replaceAll(/[\x00-\x1F\x7F<>:"/\\|?*]/g, "")
}

export function fmtTxtForSearch(str: string) {
  return str
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
}
