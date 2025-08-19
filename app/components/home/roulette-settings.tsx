import { ArrowUpDown, Bolt, Plus, Shuffle, Trash2 } from "lucide-react"
import { Button } from "~/components/ui/button"
import {
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  Drawer,
  DrawerTrigger,
  DrawerFooter,
} from "~/components/ui/drawer"
import { Input } from "~/components/ui/input"
import {
  useRouletteActions,
  useRouletteActiveWheel,
  useRouletteActiveWheelIndex,
  useRouletteWheels,
} from "./state"
import clsx from "clsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"
import { Select } from "../ui/select"
import { PrizeSelector } from "./prize-selector"
import { useVirtualizer } from "@tanstack/react-virtual"
import { useRef } from "react"

export function RouletteSettings() {
  const {
    sortPrizes,
    shufflePrizes,
    clearPrizes,
    setWheelName,
    setActiveWheel,
    createWheel,
    deleteWheel,
  } = useRouletteActions()
  const wheel = useRouletteActiveWheel()
  const wheels = useRouletteWheels()
  const activeWheelIndex = useRouletteActiveWheelIndex()

  return (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <Button
          className="absolute top-4 right-4"
          title="Open wheel settings"
          variant="icon"
        >
          <Bolt color="#8ebaf3" />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle className="font-sans">Settings</DrawerTitle>
          <DrawerDescription>
            Use this panel to rename your wheel, edit its values, and browse all
            your wheels.
          </DrawerDescription>

          <div className="flex gap-2 items-center">
            <Button
              title="Delete Wheel"
              disabled={wheels.length === 1}
              variant="destructive"
              onClick={() => deleteWheel()}
            >
              <Trash2 className="size-6" />
            </Button>
            <Select
              options={wheels.map((w, i) => ({
                label: w.name,
                value: i,
              }))}
              value={activeWheelIndex}
              onSelect={(value) => setActiveWheel(+value)}
            />
            <Button variant="outline" onClick={createWheel}>
              <Plus /> New Wheel
            </Button>
          </div>
        </DrawerHeader>

        <div className="grid gap-4">
          <div className="grid gap-6 px-4">
            <Input
              label="Wheel Name"
              placeholder="Master Wheel"
              value={wheel.name}
              onChange={(e) => setWheelName(e.target.value)}
            />

            <PrizeSelector />
          </div>

          <PrizeList />
        </div>

        <DrawerFooter className="grid grid-cols-3 gap-4">
          <Button variant="outline" onClick={shufflePrizes}>
            <Shuffle /> <span>Shuffle</span>
          </Button>
          <Button variant="outline" onClick={sortPrizes}>
            <ArrowUpDown /> <span>Sort</span>
          </Button>
          <Button variant="destructive" onClick={clearPrizes}>
            <Trash2 className="text-destructive" /> Clear
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

function PrizeList() {
  "use no memo"
  const wheel = useRouletteActiveWheel()
  const { deletePrize } = useRouletteActions()

  const parentRef = useRef<HTMLDivElement>(null)
  const prizes = wheel.prizes
  const count = prizes.length

  const rowVirtualizer = useVirtualizer({
    count,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 48,
    overscan: 8,
  })

  return (
    <div
      ref={parentRef}
      className="relative overflow-y-auto h-[calc(100vh-392px)] border-y-1"
    >
      <ul
        style={{
          height: rowVirtualizer.getTotalSize(),
          position: "relative",
        }}
      >
        {rowVirtualizer.getVirtualItems().map((vi) => {
          const displayIndex = vi.index
          const originalIndex = count - 1 - displayIndex
          const prize = prizes[originalIndex]

          return (
            <li
              key={prize.id}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${vi.start}px)`,
              }}
            >
              <div
                className={clsx(
                  "relative z-0 p-2 text-sm sm:text-lg flex gap-2 items-center justify-between",
                  displayIndex % 2 === 0 && "bg-card"
                )}
              >
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span>{prize.label}</span>
                  </TooltipTrigger>
                  {prize.kind === "image" && (
                    <TooltipContent side="left">
                      <img
                        src={prize.img}
                        className="w-16 aspect-auto"
                        onError={(e) => {
                          e.currentTarget.src = "/card.png"
                        }}
                      />
                    </TooltipContent>
                  )}
                </Tooltip>

                <Button
                  variant="destructive"
                  title="Delete"
                  onClick={() => deletePrize(originalIndex)}
                >
                  <Trash2 className="text-destructive" />
                </Button>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
