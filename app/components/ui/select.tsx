import { useEffect, useRef, useState } from "react"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./command"
import { cn, fmtTxtForSearch } from "~/lib/utils"
import { useVirtualizer } from "@tanstack/react-virtual"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"
import { Button } from "./button"
import { ChevronsUpDown } from "lucide-react"
import clsx from "clsx"

interface SelectProps {
  clearable?: boolean
  className?: string
  placeholder?: string
  value: string | number | null | undefined
  options: Array<{ label: string; value: string | number }>
  searchLabel?: string
  notFoundLabel?: string
  onSelect: (value: string) => void
}

function OptionsBox({
  clearable,
  value,
  options,
  searchLabel,
  notFoundLabel,
  onSelect,
}: SelectProps) {
  "use no memo"
  const [search, setSearch] = useState("")

  const filtered = options.filter(
    (option) =>
      option.value !== value &&
      fmtTxtForSearch(option.label).includes(fmtTxtForSearch(search))
  )
  if (clearable && value) {
    filtered.unshift({ label: "Clear selection", value: "" })
  }

  const parentRef = useRef<HTMLDivElement>(null)
  const rowVirtualizer = useVirtualizer({
    count: filtered.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 40,
    overscan: 5,
  })

  useEffect(() => {
    const el = parentRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      el.scrollBy({ top: e.deltaY })
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    return () => el.removeEventListener("wheel", onWheel)
  }, [])

  return (
    <Command shouldFilter={false}>
      <CommandInput
        className="h-9 w-full"
        placeholder={searchLabel ?? "Type to search..."}
        value={search}
        onValueChange={setSearch}
      />
      <CommandList
        ref={parentRef}
        style={{
          maxHeight: "300px",
          overflow: "auto",
          position: "relative",
        }}
      >
        <CommandEmpty>{notFoundLabel ?? "No option found."}</CommandEmpty>
        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            width: "100%",
            position: "relative",
          }}
        >
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const option = filtered[virtualRow.index]
            return (
              <div
                key={virtualRow.index + "-" + option}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              >
                <CommandItem
                  className="hover:bg-sidebar-primary/50 p-2 rounded-sm"
                  value={`${option.value}`}
                  onSelect={onSelect}
                >
                  {option.label}
                </CommandItem>
              </div>
            )
          })}
        </div>
      </CommandList>
    </Command>
  )
}

export function Select({
  clearable,
  className,
  placeholder,
  value,
  options,
  searchLabel,
  notFoundLabel,
  onSelect,
}: SelectProps) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className={cn(
        "[&>[data-radix-popper-content-wrapper]]:z-50! w-full",
        className
      )}
    >
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button            
            role="combobox"
            className={clsx("justify-between cursor-pointer", value && "before:from-accent before:to-accent")}
            variant="input"
            aria-expanded={open}
          >
            {options.find((o) => o.value === value)?.label ||
              placeholder ||
              "Select..."}
            <ChevronsUpDown className="opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="mt-2 p-2 bg-background w-[100px] sm:w-[350px] border rounded-l-md">
          <OptionsBox
            clearable={clearable}
            value={value}
            options={options}
            searchLabel={searchLabel}
            notFoundLabel={notFoundLabel}
            onSelect={(val) => {
              onSelect(val)
              setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
