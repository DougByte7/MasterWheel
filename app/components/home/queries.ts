import type { CardFilters, CardInfoResponse } from "./interfaces"
import { useQuery } from "@tanstack/react-query"

export const useGetCards = (filter: Partial<CardFilters>) => {
  const url = new URL("https://db.ygoprodeck.com/api/v7/cardinfo.php")
  const noEmpty = Object.fromEntries(
    Object.entries(filter).filter(([_, v]) => v !== undefined && v !== "")
  )
  url.search = new URLSearchParams(noEmpty as any).toString()

  return useQuery({
    staleTime: "static",
    queryKey: ["cards", noEmpty],
    queryFn: async (): Promise<CardInfoResponse> => {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return await res.json()
    },
  })
}
