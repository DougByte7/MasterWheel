import { useState } from "react"
import { sets } from "dump/sets"
import { Bolt, Check, ChevronsUpDown, Trash2 } from "lucide-react"
import { Button } from "~/components/ui/button"
import {
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  Drawer,
  DrawerTrigger,
} from "~/components/ui/drawer"
import { Input } from "~/components/ui/input"
import { useRouletteActions, useRoulettePrizes } from "./state"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@radix-ui/react-popover"
import {
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  Command,
} from "cmdk"
import { cn, fmtTxtForSearch } from "~/lib/utils"
import clsx from "clsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"

export function RouletteSettings() {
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
        <div className="grid gap-4">
          <DrawerHeader>
            <DrawerTitle className="font-sans">Settings</DrawerTitle>
            <DrawerDescription>
              Use this panel to rename your wheel, edit its values, and browse
              all your wheels.
            </DrawerDescription>
          </DrawerHeader>

          <div className="grid gap-6 px-4">
            <Input
              label="Name"
              placeholder="Master Wheel"
              description="If no name is provided, the default wheel will be overwritten"
            />

            <PrizeSelector />
          </div>

          <PrizeList />
        </div>
      </DrawerContent>
    </Drawer>
  )
}

function PrizeSelector() {
  const [{ names, types }] = useState(() => ({
    names: Array.from(new Set(sets.map((set) => set.name))),
    types: Array.from(new Set(sets.map((set) => set.type))),
  }))

  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")

  const filteredSets = sets.filter((set) =>
    fmtTxtForSearch(set.name).includes(fmtTxtForSearch(search))
  )

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="justify-between"
        >
          Select a prize too add it to your wheel...
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="mt-2 p-2 bg-background w-[350px] border rounded-l-md">
        <Command shouldFilter={false}>
          <CommandInput
            className="h-9 w-full"
            placeholder="Search sets..."
            value={search}
            onValueChange={setSearch}
          />
          <CommandList>
            <CommandEmpty>No set found.</CommandEmpty>
            <CommandGroup>
              {filteredSets.map((set) => (
                <CommandItem
                  className="hover:bg-sidebar-primary/50 p-2 rounded-sm "
                  key={set._id}
                  value={set.name}
                  onSelect={(currentValue) => {
                    setSearch(currentValue === search ? "" : currentValue)
                  }}
                >
                  {set.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

function PrizeList() {
  const prizes = useRoulettePrizes()
  const { deletePrize } = useRouletteActions()
  return (
    <div className="overflow-y-auto h-[calc(100vh-306px)] border-t-1">
      <ul>
        {prizes.map((prize, i) => (
          <li key={i}>
            <div
              className={clsx(
                "relative -z-10 p-2 text-lg flex gap-2 items-center justify-between",
                i % 2 === 0 && "bg-card"
              )}
            >
              <Tooltip>
                <TooltipTrigger asChild>
                  <span>{prize.label}</span>
                </TooltipTrigger>
                {"img" in prize && (
                  <TooltipContent side="left">
                    <img src={prize.img} className="w-16 aspect-auto" />
                  </TooltipContent>
                )}
              </Tooltip>

              <Button
                variant="destructive"
                title="Delete"
                onClick={() => deletePrize(i)}
              >
                <Trash2 className="text-destructive" />
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
