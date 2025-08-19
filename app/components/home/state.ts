import { create } from "zustand"
import { immer } from "zustand/middleware/immer"
import { persist, type StateStorage } from "zustand/middleware"
import { defaultPrizes, isRoulette } from "./config"
import { get, set, del } from "idb-keyval"
import { deflate, inflate } from "pako"
import type { Roulette, RoulettePrize } from "./interfaces"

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
    setTextPrizes: (prizes: string[]) => void
    deletePrize: (indexOrLabel: number | string) => void
    clearPrizes: VoidFunction
    shufflePrizes: VoidFunction
    sortPrizes: VoidFunction
    getShareURL: () => string
    getImportPreview: (b64url: string) => Roulette | "Invalid Code"
    importShareURL: (b64url: string) => void
  }
}

const useRouletteStore = create<RouletteState & RouletteActions>()(
  immer(
    persist(
      (set, get) => ({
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
              state.wheels[state.activeWheel].prizes.push({
                ...prize,
                id: crypto.randomUUID(),
              })
            }),
          addMultiplePrizes: (prizes) =>
            set((state) => {
              state.wheels[state.activeWheel].prizes.push(
                ...prizes.map((p) => ({ ...p, id: crypto.randomUUID() }))
              )
            }),
          setTextPrizes: (prizes) =>
            set((state) => {
              // Clear existing text prizes
              state.wheels[state.activeWheel].prizes = state.wheels[
                state.activeWheel
              ].prizes.filter((p) => p.kind !== "text")

              // Add new text prizes
              prizes.forEach((prize) => {
                state.wheels[state.activeWheel].prizes.push({
                  id: crypto.randomUUID(),
                  kind: "text",
                  label: prize,
                })
              })
            }),
          deletePrize: (indexOrLabel) =>
            set((state) => {
              const index =
                typeof indexOrLabel === "number"
                  ? indexOrLabel
                  : state.wheels[state.activeWheel].prizes.findIndex(
                      (p) => p.label === indexOrLabel
                    )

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
          getShareURL: () => {
            const data = get().wheels[get().activeWheel]
            const json = JSON.stringify(data)
            const compressed = deflate(json)
            const b64url = toBase64Url(compressed)
            return b64url
          },
          importShareURL: (b64url: string) =>
            set((state) => {
              const bytes = fromBase64Url(b64url)
              const json = inflate(bytes, { to: "string" }) as string
              const data = JSON.parse(json)

              if (!isRoulette(data)) return

              state.wheels.push(data)
              state.activeWheel = state.wheels.length - 1
            }),
          getImportPreview: (b64url: string) => {
            try {
              const bytes = fromBase64Url(b64url)
              const json = inflate(bytes, { to: "string" }) as string
              const data = JSON.parse(json)

              if (!isRoulette(data)) return "Invalid Code"

              return data
            } catch (e) {
              return "Invalid Code"
            }
          },
        },
      }),
      {
        version: 1,
        name: "roulette-prizes",
        //storage: createJSONStorage(() => storage),
        partialize: (state) => {
          const { actions, ...rest } = state
          return rest
        },
        migrate: (persisted: any, version) => {
          switch (version) {
            case 0:
              return {
                ...persisted,
                wheels: persisted.wheels.map((wheel: any) => ({
                  ...wheel,
                  prizes: wheel.prizes.map((prize: any) => ({
                    ...prize,
                    id: crypto.randomUUID(),
                  })),
                })),
              }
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

function toBase64Url(bytes: Uint8Array): string {
  let binary = ""
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i])

  const b64 = encodeURIComponent(btoa(binary))
  return b64
}

function fromBase64Url(b64url: string): Uint8Array {
  const b64 = decodeURIComponent(b64url)
  const pad = b64.length % 4 ? "===".slice(b64.length % 4) : ""
  const str = atob(b64 + pad)
  const arr = new Uint8Array(str.length)
  for (let i = 0; i < str.length; i++) arr[i] = str.charCodeAt(i)
  return arr
}
