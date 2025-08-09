import { CheckIcon, ChevronsUpDownIcon } from "lucide-react"

import { cn } from "~/lib/utils"
import { Button } from "./button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./command"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"
import { useState } from "react"

export interface ComboboxOption {
  value: string
  label: React.ReactNode
}

interface ComboboxProps {
  options: ComboboxOption[]
  value: string
  label?: string
  placeholder?: string
  onChange?: (value: string) => void
}
export function Combobox({
  options,
  label,
  placeholder,
  value,
  onChange,
}: ComboboxProps) {
  const [open, setOpen] = useState(false)
  const [v, setValue] = useState("")
  const selectedValue = value ?? v

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="input"
          role="combobox"
          aria-expanded={open}
          className="justify-between"
        >
          {value ? (
            options.find((option) => option.value === value)?.label
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
          <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="end">
        <Command>
          <CommandInput placeholder={"Search..."} />
          <CommandList>
            <CommandEmpty>No option found.</CommandEmpty>
            <CommandGroup>
              {options.slice(0, 9).map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  onSelect={(currentValue) => {
                    const newValue =
                      currentValue === selectedValue ? "" : currentValue
                    if (onChange) onChange(newValue)
                    setValue(newValue)
                    setOpen(false)
                  }}
                >
                  <CheckIcon
                    color="oklch(0.87 0.27 152.06)"
                    className={cn(
                      "mr-2 h-4 w-4 ",
                      value === option.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {option.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
