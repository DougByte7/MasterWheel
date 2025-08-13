import { create } from "zustand"
import { immer } from "zustand/middleware/immer"
import { persist, type StateStorage } from "zustand/middleware"
import { defaultPrizes } from "./config"
import { get, set, del } from "idb-keyval"
import { s } from "node_modules/react-router/dist/development/components-CuPfnyiZ.mjs"
import type { R } from "node_modules/@react-router/dev/dist/routes-CZR-bKRt"

type PrizeLabel = {
  kind: "text"
  label: string
}

type PrizeImg = {
  kind: "image"
  label: string
  img: string
  alt: string
}

export type RoulettePrize = PrizeLabel | PrizeImg

interface Roulette {
  name: string
  prizes: RoulettePrize[]
}
interface RouletteState {
  wheels: Roulette[]
  activeWheel: number
}

interface RouletteActions {
  actions: {
    setActiveWheel: (index: number) => void
    setWheelName: (name: string) => void
    createWheel: VoidFunction
    deleteWheel: (index?: number) => void
    addPrize: (prize: RoulettePrize) => void
    addMultiplePrizes: (prizes: RoulettePrize[]) => void
    deletePrize: (index: number) => void
    clearPrizes: VoidFunction
    shufflePrizes: VoidFunction
    sortPrizes: VoidFunction
  }
}

const useRouletteStore = create<RouletteState & RouletteActions>()(
  immer(
    persist(
      (set) => ({
        activeWheel: 0,
        wheels: [
          {
            name: "Master Wheel",
            prizes: defaultPrizes,
          },
        ],
        actions: {
          setActiveWheel: (index) =>
            set((state) => {
              state.activeWheel = index
            }),
          setWheelName: (name) =>
            set((state) => {
              state.wheels[state.activeWheel].name = name
            }),
          createWheel: () =>
            set((state) => {
              state.wheels.push({
                name: "New Wheel",
                prizes: [],
              })
              state.activeWheel = state.wheels.length - 1
            }),
          deleteWheel: (index) =>
            set((state) => {
              const idx = index ?? state.activeWheel
              if (state.wheels.length > 1) {
                state.wheels.splice(idx, 1)
                if (state.activeWheel >= state.wheels.length) {
                  state.activeWheel = state.wheels.length - 1
                }
              }
            }),
          addPrize: (prize) =>
            set((state) => {
              state.wheels[state.activeWheel].prizes.push(prize)
            }),
          addMultiplePrizes: (prizes) =>
            set((state) => {
              state.wheels[state.activeWheel].prizes.push(...prizes)
            }),
          deletePrize: (index) =>
            set((state) => {
              state.wheels[state.activeWheel].prizes.splice(index, 1)
            }),
          clearPrizes: () =>
            set((state) => {
              state.wheels[state.activeWheel].prizes = []
            }),
          shufflePrizes: () =>
            set((state) => {
              state.wheels[state.activeWheel].prizes.sort(
                () => Math.random() - 0.5
              )
            }),
          sortPrizes: () =>
            set((state) => {
              state.wheels[state.activeWheel].prizes.sort((a, b) =>
                b.label.localeCompare(a.label)
              )
            }),
        },
      }),
      {
        version: 0,
        name: "roulette-prizes",
        //storage: createJSONStorage(() => storage),
        partialize: (state) => {
          const { actions, ...rest } = state
          return rest
        },
        migrate: (persisted: any, version) => {
          switch (version) {
            case 0:
            default:
              return persisted
          }
        },
      }
    )
  )
)

/**
 * @todo FIX - Does not work for some reason */
const storage: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
    console.log("get", name)
    return (await get(name)) || null
  },
  setItem: async (name: string, value: string): Promise<void> => {
    console.log("set", name, value)
    await set(name, value)
  },
  removeItem: async (name: string): Promise<void> => {
    await del(name)
  },
}

export const useRouletteActions = () =>
  useRouletteStore((state) => state.actions)

export const useRouletteActiveWheel = () =>
  useRouletteStore((state) => state.wheels[state.activeWheel])

export const useRouletteActiveWheelIndex = () =>
  useRouletteStore((state) => state.activeWheel)

export const useRouletteWheels = () => useRouletteStore((state) => state.wheels)
