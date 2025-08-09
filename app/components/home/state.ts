import { create } from "zustand"
import { immer } from "zustand/middleware/immer"
import { defaultPrizes } from "./config"

type PrizeLabel = {
  label: string
}

type PrizeImg = {
  label: string
  img: string
  alt: string
}

export type RoulettePrize = PrizeLabel | PrizeImg

interface RouletteState {
  prizes: RoulettePrize[]
}

interface RouletteActions {
  actions: {
    addPrize: (prize: RoulettePrize) => void
    deletePrize: (index: number) => void
  }
}

const useRouletteStore = create<RouletteState & RouletteActions>()(
  immer((set) => ({
    prizes: defaultPrizes,
    actions: {
      addPrize: (prize) =>
        set((state) => {
          state.prizes.push(prize)
        }),
      deletePrize: (index) =>
        set((state) => {
          state.prizes.splice(index, 1)
        }),
    },
  }))
)

export const useRouletteActions = () =>
  useRouletteStore((state) => state.actions)

export const useRoulettePrizes = () => useRouletteStore((state) => state.prizes)
